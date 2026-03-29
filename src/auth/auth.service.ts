import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { Role, User } from '@prisma/client';
import * as argon2 from 'argon2';
import { randomBytes } from 'crypto';
import type { Request } from 'express';
import type { StringValue } from 'ms';
import { UsersService } from '../users/users.service';
import { EmailService } from './email.service';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { RegisterDto } from './dto/register.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import type { JwtPayload } from './types/jwt-payload.type';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly emailService: EmailService,
  ) {}

  async register(dto: RegisterDto, request?: Request) {
    await this.ensureUniqueCredentials(dto.email, dto.username);

    const passwordHash = await argon2.hash(dto.password);
    const user = await this.usersService.create({
      firstName: dto.firstName,
      lastName: dto.lastName,
      email: dto.email,
      username: dto.username,
      passwordHash,
      role: Role.USER,
    });

    return this.createAuthResponse(user, request);
  }

  async login(dto: LoginDto, request?: Request) {
    const user = await this.usersService.findByEmailOrUsername(dto.login);

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await argon2.verify(
      user.passwordHash,
      dto.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.createAuthResponse(user, request);
  }

  async refresh(dto: RefreshTokenDto, request?: Request) {
    const payload = await this.verifyRefreshToken(dto.refreshToken);
    const user = await this.usersService.findById(payload.sub);

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const storedToken = await this.usersService.getLatestRefreshToken(user.id);

    if (!storedToken || storedToken.expiresAt.getTime() <= Date.now()) {
      throw new UnauthorizedException('Refresh token expired');
    }

    if (storedToken.revokedAt) {
      throw new UnauthorizedException('Refresh token revoked');
    }

    const isRefreshTokenValid = await argon2.verify(
      storedToken.tokenHash,
      dto.refreshToken,
    );

    if (!isRefreshTokenValid) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    await this.usersService.revokeRefreshTokens(user.id);

    return this.createAuthResponse(user, request);
  }

  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.usersService.findByEmail(dto.email);

    if (user && user.isActive) {
      const code = this.generateOtpCode();
      const codeHash = await argon2.hash(code);

      await this.usersService.storePasswordResetCode({
        userId: user.id,
        email: user.email,
        codeHash,
        expiresAt: new Date(Date.now() + 10 * 60_000),
      });

      await this.emailService.sendPasswordResetCode(user.email, code);
    }

    return {
      success: true,
      message: 'If this email exists, a verification code has been sent',
    };
  }

  async resetPassword(dto: ResetPasswordDto) {
    const user = await this.usersService.findByEmail(dto.email);

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid reset code');
    }

    const storedCode = await this.usersService.getLatestPasswordResetCode(
      user.id,
      dto.email,
    );

    if (!storedCode || storedCode.expiresAt.getTime() <= Date.now()) {
      throw new UnauthorizedException('Reset code expired');
    }

    const isCodeValid = await argon2.verify(storedCode.codeHash, dto.code);

    if (!isCodeValid) {
      throw new UnauthorizedException('Invalid reset code');
    }

    const passwordHash = await argon2.hash(dto.newPassword);

    await this.usersService.update(user.id, {
      passwordHash,
    });
    await this.usersService.markPasswordResetCodeUsed(storedCode.id);
    await this.usersService.revokeRefreshTokens(user.id);

    return {
      success: true,
      message: 'Password reset successfully',
    };
  }

  async logout(userId: string) {
    await this.usersService.revokeRefreshTokens(userId);

    return {
      success: true,
      message: 'Logged out successfully',
    };
  }

  async me(userId: string) {
    const user = await this.usersService.getPublicProfile(userId);

    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    return user;
  }

  private async createAuthResponse(user: User, request?: Request) {
    const safeUser = this.usersService.stripSensitiveFields(user);
    const tokens = await this.issueTokens(user, request);

    return {
      success: true,
      message: 'Authentication successful',
      user: safeUser,
      tokens,
    };
  }

  private async issueTokens(user: User, request?: Request) {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const accessExpiresIn = (this.configService.get<string>(
      'JWT_ACCESS_EXPIRES_IN',
    ) ?? '15m') as StringValue;
    const refreshExpiresIn = (this.configService.get<string>(
      'JWT_REFRESH_EXPIRES_IN',
    ) ?? '7d') as StringValue;
    const accessSecret =
      this.configService.get<string>('JWT_ACCESS_SECRET') ??
      'change_me_access_secret';
    const refreshSecret =
      this.configService.get<string>('JWT_REFRESH_SECRET') ??
      'change_me_refresh_secret';

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(payload, {
        secret: accessSecret,
        expiresIn: accessExpiresIn,
      }),
      this.jwtService.signAsync(
        {
          ...payload,
          tokenId: randomBytes(16).toString('hex'),
        },
        {
          secret: refreshSecret,
          expiresIn: refreshExpiresIn,
        },
      ),
    ]);

    const refreshTokenHash = await argon2.hash(refreshToken);

    await this.usersService.storeRefreshToken({
      userId: user.id,
      tokenHash: refreshTokenHash,
      expiresAt: this.getFutureDate(refreshExpiresIn),
      ipAddress: request?.ip,
      userAgent: request?.headers['user-agent'],
    });

    return {
      accessToken,
      refreshToken,
    };
  }

  private async ensureUniqueCredentials(email: string, username: string) {
    const [isEmailTaken, isUsernameTaken] = await Promise.all([
      this.usersService.isEmailTaken(email),
      this.usersService.isUsernameTaken(username),
    ]);

    if (isEmailTaken) {
      throw new BadRequestException('Email is already in use');
    }

    if (isUsernameTaken) {
      throw new BadRequestException('Username is already in use');
    }
  }

  private async verifyRefreshToken(token: string) {
    try {
      const secret =
        this.configService.get<string>('JWT_REFRESH_SECRET') ??
        'change_me_refresh_secret';

      return await this.jwtService.verifyAsync<JwtPayload>(token, {
        secret,
      });
    } catch {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  private getFutureDate(expiresIn: string) {
    const now = Date.now();

    if (expiresIn.endsWith('m')) {
      return new Date(now + Number(expiresIn.slice(0, -1)) * 60_000);
    }

    if (expiresIn.endsWith('h')) {
      return new Date(now + Number(expiresIn.slice(0, -1)) * 3_600_000);
    }

    if (expiresIn.endsWith('d')) {
      return new Date(now + Number(expiresIn.slice(0, -1)) * 86_400_000);
    }

    return new Date(now + 7 * 86_400_000);
  }

  private generateOtpCode() {
    return String(Math.floor(100000 + Math.random() * 900000));
  }
}
