import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';
import { UsersService } from '../users/users.service';
import { EmailService } from './email.service';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { RegisterDto } from './dto/register.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
export declare class AuthService {
    private readonly usersService;
    private readonly jwtService;
    private readonly configService;
    private readonly emailService;
    constructor(usersService: UsersService, jwtService: JwtService, configService: ConfigService, emailService: EmailService);
    register(dto: RegisterDto, request?: Request): Promise<{
        success: boolean;
        message: string;
        user: {
            id: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            firstName: string;
            lastName: string | null;
            email: string;
            username: string;
            avatar: string | null;
            phone: string | null;
            address: string | null;
            position: string | null;
            role: import("@prisma/client").$Enums.Role;
        };
        tokens: {
            accessToken: string;
            refreshToken: string;
        };
    }>;
    login(dto: LoginDto, request?: Request): Promise<{
        success: boolean;
        message: string;
        user: {
            id: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            firstName: string;
            lastName: string | null;
            email: string;
            username: string;
            avatar: string | null;
            phone: string | null;
            address: string | null;
            position: string | null;
            role: import("@prisma/client").$Enums.Role;
        };
        tokens: {
            accessToken: string;
            refreshToken: string;
        };
    }>;
    refresh(dto: RefreshTokenDto, request?: Request): Promise<{
        success: boolean;
        message: string;
        user: {
            id: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            firstName: string;
            lastName: string | null;
            email: string;
            username: string;
            avatar: string | null;
            phone: string | null;
            address: string | null;
            position: string | null;
            role: import("@prisma/client").$Enums.Role;
        };
        tokens: {
            accessToken: string;
            refreshToken: string;
        };
    }>;
    forgotPassword(dto: ForgotPasswordDto): Promise<{
        success: boolean;
        message: string;
    }>;
    resetPassword(dto: ResetPasswordDto): Promise<{
        success: boolean;
        message: string;
    }>;
    logout(userId: string): Promise<{
        success: boolean;
        message: string;
    }>;
    me(userId: string): Promise<{
        id: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        firstName: string;
        lastName: string | null;
        email: string;
        username: string;
        avatar: string | null;
        phone: string | null;
        address: string | null;
        position: string | null;
        role: import("@prisma/client").$Enums.Role;
    }>;
    private createAuthResponse;
    private issueTokens;
    private ensureUniqueCredentials;
    private verifyRefreshToken;
    private getFutureDate;
    private generateOtpCode;
}
