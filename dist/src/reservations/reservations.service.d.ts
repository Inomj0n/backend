import { PrismaService } from '../prisma/prisma.service';
import { CreateReservationDto } from './dto/create-reservation.dto';
export declare class ReservationsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findMyReservations(userId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        reservedFor: Date;
        guestsCount: number;
        placeLabel: string | null;
        notes: string | null;
        status: import("@prisma/client").$Enums.ReservationStatus;
        contactName: string | null;
        contactPhone: string;
        userId: string | null;
    }[]>;
    create(userId: string, dto: CreateReservationDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        reservedFor: Date;
        guestsCount: number;
        placeLabel: string | null;
        notes: string | null;
        status: import("@prisma/client").$Enums.ReservationStatus;
        contactName: string | null;
        contactPhone: string;
        userId: string | null;
    }>;
}
