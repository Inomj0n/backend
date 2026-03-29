import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
export declare class NewsQueryDto extends PaginationQueryDto {
    lang?: 'ru' | 'en' | 'uz';
    search?: string;
}
