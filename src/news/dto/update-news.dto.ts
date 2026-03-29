import { IsBoolean, IsOptional, IsString, MinLength } from 'class-validator';

export class UpdateNewsDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  titleRu?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  titleEn?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  titleUz?: string;

  @IsOptional()
  @IsString()
  image?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  descriptionRu?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  descriptionEn?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  descriptionUz?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsString()
  authorId?: string;
}
