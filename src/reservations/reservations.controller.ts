import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { successResponse } from '../common/api-response';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { ReservationsService } from './reservations.service';

@UseGuards(JwtAuthGuard)
@Controller('reservations')
export class ReservationsController {
  constructor(private readonly reservationsService: ReservationsService) {}

  @Get()
  async findMyReservations(@CurrentUser() user: { id: string }) {
    const reservations = await this.reservationsService.findMyReservations(
      user.id,
    );
    return successResponse(reservations);
  }

  @Post()
  async create(
    @CurrentUser() user: { id: string },
    @Body() dto: CreateReservationDto,
  ) {
    const reservation = await this.reservationsService.create(user.id, dto);
    return successResponse(reservation, 'reservation_created');
  }
}
