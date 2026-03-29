import { CreateOrderDto } from './dto/create-order.dto';
import { OrdersService } from './orders.service';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    findMyOrders(user: {
        id: string;
    }): Promise<{
        statusCode: number;
        message: string;
        data: {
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
        }[];
    }>;
    create(user: {
        id: string;
    }, dto: CreateOrderDto): Promise<{
        statusCode: number;
        message: string;
        data: {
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
        };
    }>;
}
