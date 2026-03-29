import { Injectable } from '@nestjs/common';
import { Prisma, Role, User } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

type CreateUserParams = {
  firstName: string;
  lastName?: string;
  email: string;
  username: string;
  passwordHash: string;
  role?: Role;
};

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  create(params: CreateUserParams) {
    return this.prisma.user.create({
      data: {
        firstName: params.firstName,
        lastName: params.lastName,
        email: params.email.toLowerCase(),
        username: params.username.toLowerCase(),
        passwordHash: params.passwordHash,
        role: params.role ?? Role.USER,
      },
    });
  }

  findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });
  }

  findByUsername(username: string) {
    return this.prisma.user.findUnique({
      where: { username: username.toLowerCase() },
    });
  }

  findByEmailOrUsername(value: string) {
    return this.prisma.user.findFirst({
      where: {
        OR: [{ email: value.toLowerCase() }, { username: value.toLowerCase() }],
      },
    });
  }

  async isEmailTaken(email: string) {
    const user = await this.findByEmail(email);
    return Boolean(user);
  }

  async isUsernameTaken(username: string) {
    const user = await this.findByUsername(username);
    return Boolean(user);
  }

  getPublicProfile(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        firstName: true,
        lastName: true,
        email: true,
        username: true,
        avatar: true,
        phone: true,
        address: true,
        position: true,
        role: true,
      },
    });
  }

  update(userId: string, data: Prisma.UserUpdateInput) {
    return this.prisma.user.update({
      where: { id: userId },
      data,
    });
  }

  async storeRefreshToken(params: {
    userId: string;
    tokenHash: string;
    expiresAt: Date;
    userAgent?: string;
    ipAddress?: string;
  }) {
    await this.prisma.refreshToken.deleteMany({
      where: { userId: params.userId },
    });

    return this.prisma.refreshToken.create({
      data: {
        userId: params.userId,
        tokenHash: params.tokenHash,
        expiresAt: params.expiresAt,
        userAgent: params.userAgent,
        ipAddress: params.ipAddress,
      },
    });
  }

  getLatestRefreshToken(userId: string) {
    return this.prisma.refreshToken.findFirst({
      where: {
        userId,
        revokedAt: null,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  revokeRefreshTokens(userId: string) {
    return this.prisma.refreshToken.updateMany({
      where: {
        userId,
        revokedAt: null,
      },
      data: {
        revokedAt: new Date(),
      },
    });
  }

  async storePasswordResetCode(params: {
    userId: string;
    email: string;
    codeHash: string;
    expiresAt: Date;
  }) {
    await this.prisma.passwordResetCode.updateMany({
      where: {
        userId: params.userId,
        usedAt: null,
      },
      data: {
        usedAt: new Date(),
      },
    });

    return this.prisma.passwordResetCode.create({
      data: {
        userId: params.userId,
        email: params.email.toLowerCase(),
        codeHash: params.codeHash,
        expiresAt: params.expiresAt,
      },
    });
  }

  getLatestPasswordResetCode(userId: string, email: string) {
    return this.prisma.passwordResetCode.findFirst({
      where: {
        userId,
        email: email.toLowerCase(),
        usedAt: null,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  markPasswordResetCodeUsed(id: string) {
    return this.prisma.passwordResetCode.update({
      where: { id },
      data: {
        usedAt: new Date(),
      },
    });
  }

  stripSensitiveFields(user: User) {
    const { passwordHash, ...safeUser } = user;
    void passwordHash;

    return safeUser;
  }
}
