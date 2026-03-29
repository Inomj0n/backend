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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
let OrdersService = class OrdersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findMyOrders(userId) {
        const orders = await this.prisma.order.findMany({
            where: {
                userId,
            },
            orderBy: {
                createdAt: 'desc',
            },
            include: {
                items: {
                    include: {
                        product: {
                            select: {
                                id: true,
                                nameRu: true,
                                nameEn: true,
                                nameUz: true,
                                slug: true,
                                image: true,
                            },
                        },
                    },
                },
            },
        });
        return orders.map((order) => ({
            ...order,
            totalPrice: Number(order.totalPrice),
            deliveryPrice: Number(order.deliveryPrice),
            items: order.items.map((item) => ({
                ...item,
                price: Number(item.price),
                product: {
                    ...item.product,
                    name: item.product.nameRu,
                },
            })),
        }));
    }
    async create(userId, dto) {
        const productIds = dto.items.map((item) => item.productId);
        const products = await this.prisma.product.findMany({
            where: {
                id: {
                    in: productIds,
                },
                isActive: true,
                isAvailable: true,
            },
        });
        if (products.length !== productIds.length) {
            throw new common_1.BadRequestException('Some products are missing or unavailable');
        }
        const productMap = new Map(products.map((product) => [product.id, product]));
        const deliveryPrice = new client_1.Prisma.Decimal(0);
        let totalPrice = new client_1.Prisma.Decimal(0);
        const items = dto.items.map((item) => {
            const product = productMap.get(item.productId);
            if (!product) {
                throw new common_1.BadRequestException(`Product ${item.productId} not found`);
            }
            const linePrice = product.price.mul(item.quantity);
            totalPrice = totalPrice.add(linePrice);
            return {
                productId: product.id,
                quantity: item.quantity,
                price: product.price,
            };
        });
        const order = await this.prisma.order.create({
            data: {
                userId,
                paymentMethod: dto.paymentMethod,
                paymentStatus: client_1.PaymentStatus.PENDING,
                status: client_1.OrderStatus.PENDING,
                deliveryAddress: dto.deliveryAddress,
                latitude: dto.latitude,
                longitude: dto.longitude,
                notes: dto.notes,
                contactName: dto.contactName,
                contactPhone: dto.contactPhone,
                deliveryPrice,
                totalPrice: totalPrice.add(deliveryPrice),
                items: {
                    create: items,
                },
            },
            include: {
                items: {
                    include: {
                        product: {
                            select: {
                                id: true,
                                nameRu: true,
                                nameEn: true,
                                nameUz: true,
                                slug: true,
                                image: true,
                            },
                        },
                    },
                },
            },
        });
        return {
            ...order,
            totalPrice: Number(order.totalPrice),
            deliveryPrice: Number(order.deliveryPrice),
            items: order.items.map((item) => ({
                ...item,
                price: Number(item.price),
                product: {
                    ...item.product,
                    name: item.product.nameRu,
                },
            })),
        };
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map