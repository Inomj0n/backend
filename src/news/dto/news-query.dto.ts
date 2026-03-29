import { IsIn, IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { locales } from '../../common/locale';

export class NewsQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsIn(locales)
  lang?: 'ru' | 'en' | 'uz';

  @IsOptional()
  @IsString()
  search?: string;
}
