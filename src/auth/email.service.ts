import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer, { type Transporter } from 'nodemailer';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private transporter: Transporter | null = null;

  constructor(private readonly configService: ConfigService) {}

  private getTransporter() {
    if (this.transporter) {
      return this.transporter;
    }

    const host = this.configService.get<string>('SMTP_HOST');
    const port = Number(this.configService.get<string>('SMTP_PORT') ?? 587);
    const user = this.configService.get<string>('SMTP_USER');
    const pass = this.configService.get<string>('SMTP_PASS');
    const secure = this.configService.get<string>('SMTP_SECURE') === 'true';

    if (!host || !user || !pass) {
      return null;
    }

    this.transporter = nodemailer.createTransport({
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

  async sendPasswordResetCode(email: string, code: string) {
    const from =
      this.configService.get<string>('SMTP_FROM') ??
      'no-reply@burgerking.local';
    const appName = this.configService.get<string>('APP_NAME') ?? 'Burger King';
    const transporter = this.getTransporter();

    if (!transporter) {
      this.logger.warn(
        `SMTP is not configured. Password reset code for ${email}: ${code}`,
      );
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
}
