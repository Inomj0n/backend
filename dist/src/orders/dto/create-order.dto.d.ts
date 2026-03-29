import { PaymentMethod } from '@prisma/client';
declare class CreateOrderItemDto {
    productId: string;
    quantity: number;
}
export declare class CreateOrderDto {
    paymentMethod: PaymentMethod;
    deliveryAddress?: string;
    latitude?: number;
    longitude?: number;
    notes?: string;
    contactName?: string;
    contactPhone?: string;
    items: CreateOrderItemDto[];
}
export {};
