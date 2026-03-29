import { CreateReservationDto } from './dto/create-reservation.dto';
import { ReservationsService } from './reservations.service';
export declare class ReservationsController {
    private readonly reservationsService;
    constructor(reservationsService: ReservationsService);
    findMyReservations(user: {
        id: string;
    }): Promise<{
        statusCode: number;
        message: string;
        data: {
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
        }[];
    }>;
    create(user: {
        id: string;
    }, dto: CreateReservationDto): Promise<{
        statusCode: number;
        message: string;
        data: {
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
        };
    }>;
}
