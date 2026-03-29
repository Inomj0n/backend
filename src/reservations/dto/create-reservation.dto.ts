import { Type } from 'class-transformer';
import {
  IsDateString,
  IsInt,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class CreateReservationDto {
  @IsDateString()
  reservedFor!: string;

  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(30)
  guestsCount!: number;

  @IsString()
  contactName!: string;

  @IsString()
  contactPhone!: string;

  @IsOptional()
  @IsString()
  placeLabel?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
