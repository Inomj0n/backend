import { Injectable } from '@nestjs/common';
import { ReservationStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReservationDto } from './dto/create-reservation.dto';

@Injectable()
export class ReservationsService {
  constructor(private readonly prisma: PrismaService) {}

  async findMyReservations(userId: string) {
    return this.prisma.reservation.findMany({
      where: {
        userId,
      },
      orderBy: {
        reservedFor: 'desc',
      },
    });
  }

  async create(userId: string, dto: CreateReservationDto) {
    return this.prisma.reservation.create({
      data: {
        userId,
        reservedFor: new Date(dto.reservedFor),
        guestsCount: dto.guestsCount,
        contactName: dto.contactName,
        contactPhone: dto.contactPhone,
        placeLabel: dto.placeLabel,
        notes: dto.notes,
        status: ReservationStatus.PENDING,
      },
    });
  }
}
