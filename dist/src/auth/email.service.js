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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var EmailService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nodemailer_1 = __importDefault(require("nodemailer"));
let EmailService = EmailService_1 = class EmailService {
    configService;
    logger = new common_1.Logger(EmailService_1.name);
    transporter = null;
    constructor(configService) {
        this.configService = configService;
    }
    getTransporter() {
        if (this.transporter) {
            return this.transporter;
        }
        const host = this.configService.get('SMTP_HOST');
        const port = Number(this.configService.get('SMTP_PORT') ?? 587);
        const user = this.configService.get('SMTP_USER');
        const pass = this.configService.get('SMTP_PASS');
        const secure = this.configService.get('SMTP_SECURE') === 'true';
        if (!host || !user || !pass) {
            return null;
        }
        this.transporter = nodemailer_1.default.createTransport({
            host,
            port,
            secure,
            auth: {
                user,
                pass,
            },
        });
        return this.transporter;
    }
    async sendPasswordResetCode(email, code) {
        const from = this.configService.get('SMTP_FROM') ??
            'no-reply@burgerking.local';
        const appName = this.configService.get('APP_NAME') ?? 'Burger King';
        const transporter = this.getTransporter();
        if (!transporter) {
            this.logger.warn(`SMTP is not configured. Password reset code for ${email}: ${code}`);
            return;
        }
        await transporter.sendMail({
            from,
            to: email,
            subject: `${appName}: password reset code`,
            text: `Your password reset code is ${code}. This code is valid for 10 minutes.`,
            html: `<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5">
        <p>Your password reset code is:</p>
        <p style="font-size:28px;font-weight:700;letter-spacing:6px">${code}</p>
        <p>This code is valid for 10 minutes.</p>
      </div>`,
        });
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = EmailService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], EmailService);
//# sourceMappingURL=email.service.js.map