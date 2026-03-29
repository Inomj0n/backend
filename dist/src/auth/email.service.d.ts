import { ConfigService } from '@nestjs/config';
export declare class EmailService {
    private readonly configService;
    private readonly logger;
    private transporter;
    constructor(configService: ConfigService);
    private getTransporter;
    sendPasswordResetCode(email: string, code: string): Promise<void>;
}
