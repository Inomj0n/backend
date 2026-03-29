import type { Request } from 'express';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { RegisterDto } from './dto/register.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { AuthService } from './auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto, request: Request): Promise<{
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
    login(dto: LoginDto, request: Request): Promise<{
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
    refresh(dto: RefreshTokenDto, request: Request): Promise<{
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
    logout(user: {
        id: string;
    }): Promise<{
        success: boolean;
        message: string;
    }>;
    me(user: {
        id: string;
    }): Promise<{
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
}
