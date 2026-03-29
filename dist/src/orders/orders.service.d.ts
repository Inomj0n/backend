import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
export declare class OrdersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findMyOrders(userId: string): Promise<{
        totalPrice: number;
        deliveryPrice: number;
        items: {
            price: number;
            product: {
                name: string;
                id: string;
                image: string | null;
                nameRu: string;
                nameEn: string;
                nameUz: string;
                slug: string;
            };
            id: string;
            createdAt: Date;
            updatedAt: Date;
            productId: string;
            quantity: number;
            orderId: string;
        }[];
        id: string;
        createdAt: Date;
        updatedAt: Date;
        notes: string | null;
        status: import("@prisma/client").$Enums.OrderStatus;
        contactName: string | null;
        contactPhone: string | null;
        userId: string | null;
        paymentMethod: import("@prisma/client").$Enums.PaymentMethod;
        paymentStatus: import("@prisma/client").$Enums.PaymentStatus;
        deliveryAddress: string | null;
        latitude: number | null;
        longitude: number | null;
    }[]>;
    create(userId: string, dto: CreateOrderDto): Promise<{
        totalPrice: number;
        deliveryPrice: number;
        items: {
            price: number;
            product: {
                name: string;
                id: string;
                image: string | null;
                nameRu: string;
                nameEn: string;
                nameUz: string;
                slug: string;
            };
            id: string;
            createdAt: Date;
            updatedAt: Date;
            productId: string;
            quantity: number;
            orderId: string;
        }[];
        id: string;
        createdAt: Date;
        updatedAt: Date;
        notes: string | null;
        status: import("@prisma/client").$Enums.OrderStatus;
        contactName: string | null;
        contactPhone: string | null;
        userId: string | null;
        paymentMethod: import("@prisma/client").$Enums.PaymentMethod;
        paymentStatus: import("@prisma/client").$Enums.PaymentStatus;
        deliveryAddress: string | null;
        latitude: number | null;
        longitude: number | null;
    }>;
}
