import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
export declare class ProductsQueryDto extends PaginationQueryDto {
    lang?: 'ru' | 'en' | 'uz';
    search?: string;
    category?: string;
    availableOnly: boolean;
}
