import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { successResponse } from '../common/api-response';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrdersService } from './orders.service';

@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  async findMyOrders(@CurrentUser() user: { id: string }) {
    const orders = await this.ordersService.findMyOrders(user.id);
    return successResponse(orders);
  }

  @Post()
  async create(
    @CurrentUser() user: { id: string },
    @Body() dto: CreateOrderDto,
  ) {
    const order = await this.ordersService.create(user.id, dto);
    return successResponse(order, 'order_created');
  }
}
