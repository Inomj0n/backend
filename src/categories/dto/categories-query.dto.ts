import { Transform } from 'class-transformer';
import { IsBoolean, IsIn, IsOptional } from 'class-validator';
import { locales } from '../../common/locale';

function toBoolean(value: unknown) {
  if (typeof value === 'boolean') {
    return value;
  }

  if (typeof value === 'string') {
    return value === 'true' || value === '1';
  }

  return false;
}

export class CategoriesQueryDto {
  @IsOptional()
  @IsIn(locales)
  lang?: 'ru' | 'en' | 'uz';

  @IsOptional()
  @Transform(({ value }) => toBoolean(value))
  @IsBoolean()
  includeProducts = false;
}
