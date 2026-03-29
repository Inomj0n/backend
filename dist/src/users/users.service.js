"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
let UsersService = class UsersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    create(params) {
        return this.prisma.user.create({
            data: {
                firstName: params.firstName,
                lastName: params.lastName,
                email: params.email.toLowerCase(),
                username: params.username.toLowerCase(),
                passwordHash: params.passwordHash,
                role: params.role ?? client_1.Role.USER,
            },
        });
    }
    findById(id) {
        return this.prisma.user.findUnique({
            where: { id },
        });
    }
    findByEmail(email) {
        return this.prisma.user.findUnique({
            where: { email: email.toLowerCase() },
        });
    }
    findByUsername(username) {
        return this.prisma.user.findUnique({
            where: { username: username.toLowerCase() },
        });
    }
    findByEmailOrUsername(value) {
        return this.prisma.user.findFirst({
            where: {
                OR: [{ email: value.toLowerCase() }, { username: value.toLowerCase() }],
            },
        });
    }
    async isEmailTaken(email) {
        const user = await this.findByEmail(email);
        return Boolean(user);
    }
    async isUsernameTaken(username) {
        const user = await this.findByUsername(username);
        return Boolean(user);
    }
    getPublicProfile(userId) {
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
    update(userId, data) {
        return this.prisma.user.update({
            where: { id: userId },
            data,
        });
    }
    async storeRefreshToken(params) {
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
    getLatestRefreshToken(userId) {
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
    revokeRefreshTokens(userId) {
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
    async storePasswordResetCode(params) {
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
    getLatestPasswordResetCode(userId, email) {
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
    markPasswordResetCodeUsed(id) {
        return this.prisma.passwordResetCode.update({
            where: { id },
            data: {
                usedAt: new Date(),
            },
        });
    }
    stripSensitiveFields(user) {
        const { passwordHash, ...safeUser } = user;
        void passwordHash;
        return safeUser;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsersService);
//# sourceMappingURL=users.service.js.map