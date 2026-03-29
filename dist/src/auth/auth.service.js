"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const client_1 = require("@prisma/client");
const argon2 = __importStar(require("argon2"));
const crypto_1 = require("crypto");
const users_service_1 = require("../users/users.service");
const email_service_1 = require("./email.service");
let AuthService = class AuthService {
    usersService;
    jwtService;
    configService;
    emailService;
    constructor(usersService, jwtService, configService, emailService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
        this.configService = configService;
        this.emailService = emailService;
    }
    async register(dto, request) {
        await this.ensureUniqueCredentials(dto.email, dto.username);
        const passwordHash = await argon2.hash(dto.password);
        const user = await this.usersService.create({
            firstName: dto.firstName,
            lastName: dto.lastName,
            email: dto.email,
            username: dto.username,
            passwordHash,
            role: client_1.Role.USER,
        });
        return this.createAuthResponse(user, request);
    }
    async login(dto, request) {
        const user = await this.usersService.findByEmailOrUsername(dto.login);
        if (!user || !user.isActive) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const isPasswordValid = await argon2.verify(user.passwordHash, dto.password);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        return this.createAuthResponse(user, request);
    }
    async refresh(dto, request) {
        const payload = await this.verifyRefreshToken(dto.refreshToken);
        const user = await this.usersService.findById(payload.sub);
        if (!user || !user.isActive) {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
        const storedToken = await this.usersService.getLatestRefreshToken(user.id);
        if (!storedToken || storedToken.expiresAt.getTime() <= Date.now()) {
            throw new common_1.UnauthorizedException('Refresh token expired');
        }
        if (storedToken.revokedAt) {
            throw new common_1.UnauthorizedException('Refresh token revoked');
        }
        const isRefreshTokenValid = await argon2.verify(storedToken.tokenHash, dto.refreshToken);
        if (!isRefreshTokenValid) {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
        await this.usersService.revokeRefreshTokens(user.id);
        return this.createAuthResponse(user, request);
    }
    async forgotPassword(dto) {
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
    async resetPassword(dto) {
        const user = await this.usersService.findByEmail(dto.email);
        if (!user || !user.isActive) {
            throw new common_1.UnauthorizedException('Invalid reset code');
        }
        const storedCode = await this.usersService.getLatestPasswordResetCode(user.id, dto.email);
        if (!storedCode || storedCode.expiresAt.getTime() <= Date.now()) {
            throw new common_1.UnauthorizedException('Reset code expired');
        }
        const isCodeValid = await argon2.verify(storedCode.codeHash, dto.code);
        if (!isCodeValid) {
            throw new common_1.UnauthorizedException('Invalid reset code');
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
    async logout(userId) {
        await this.usersService.revokeRefreshTokens(userId);
        return {
            success: true,
            message: 'Logged out successfully',
        };
    }
    async me(userId) {
        const user = await this.usersService.getPublicProfile(userId);
        if (!user) {
            throw new common_1.UnauthorizedException('User not found');
        }
        return user;
    }
    async createAuthResponse(user, request) {
        const safeUser = this.usersService.stripSensitiveFields(user);
        const tokens = await this.issueTokens(user, request);
        return {
            success: true,
            message: 'Authentication successful',
            user: safeUser,
            tokens,
        };
    }
    async issueTokens(user, request) {
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
        };
        const accessExpiresIn = (this.configService.get('JWT_ACCESS_EXPIRES_IN') ?? '15m');
        const refreshExpiresIn = (this.configService.get('JWT_REFRESH_EXPIRES_IN') ?? '7d');
        const accessSecret = this.configService.get('JWT_ACCESS_SECRET') ??
            'change_me_access_secret';
        const refreshSecret = this.configService.get('JWT_REFRESH_SECRET') ??
            'change_me_refresh_secret';
        const [accessToken, refreshToken] = await Promise.all([
            this.jwtService.signAsync(payload, {
                secret: accessSecret,
                expiresIn: accessExpiresIn,
            }),
            this.jwtService.signAsync({
                ...payload,
                tokenId: (0, crypto_1.randomBytes)(16).toString('hex'),
            }, {
                secret: refreshSecret,
                expiresIn: refreshExpiresIn,
            }),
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
    async ensureUniqueCredentials(email, username) {
        const [isEmailTaken, isUsernameTaken] = await Promise.all([
            this.usersService.isEmailTaken(email),
            this.usersService.isUsernameTaken(username),
        ]);
        if (isEmailTaken) {
            throw new common_1.BadRequestException('Email is already in use');
        }
        if (isUsernameTaken) {
            throw new common_1.BadRequestException('Username is already in use');
        }
    }
    async verifyRefreshToken(token) {
        try {
            const secret = this.configService.get('JWT_REFRESH_SECRET') ??
                'change_me_refresh_secret';
            return await this.jwtService.verifyAsync(token, {
                secret,
            });
        }
        catch {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
    }
    getFutureDate(expiresIn) {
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
    generateOtpCode() {
        return String(Math.floor(100000 + Math.random() * 900000));
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService,
        config_1.ConfigService,
        email_service_1.EmailService])
], AuthService);
//# sourceMappingURL=auth.service.js.map