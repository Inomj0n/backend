import { BadRequestException, Injectable } from '@nestjs/common';
import { OrderStatus, PaymentStatus, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async findMyOrders(userId: string) {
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

  async create(userId: string, dto: CreateOrderDto) {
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
      throw new BadRequestException('Some products are missing or unavailable');
    }

    const productMap = new Map(
      products.map((product) => [product.id, product]),
    );
    const deliveryPrice = new Prisma.Decimal(0);
    let totalPrice = new Prisma.Decimal(0);

    const items = dto.items.map((item) => {
      const product = productMap.get(item.productId);

      if (!product) {
        throw new BadRequestException(`Product ${item.productId} not found`);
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
        paymentStatus: PaymentStatus.PENDING,
        status: OrderStatus.PENDING,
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
}
