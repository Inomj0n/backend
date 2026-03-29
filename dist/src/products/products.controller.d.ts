import { ProductsQueryDto } from './dto/products-query.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductsService } from './products.service';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(query: ProductsQueryDto): Promise<{
        statusCode: number;
        message: string;
        data: {
            id: string;
            name: string;
            slug: string;
            description: string;
            price: number;
            image: string | null;
            rating: number;
            reviewsCount: number;
            isAvailable: boolean;
            createdAt: Date;
            updatedAt: Date;
            category: {
                id: string;
                name: string;
                slug: string;
            };
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            pageCount: number;
        };
    }>;
    findOne(identifier: string, query: ProductsQueryDto): Promise<{
        statusCode: number;
        message: string;
        data: {
            id: string;
            name: string;
            slug: string;
            description: string;
            price: number;
            image: string | null;
            rating: number;
            reviewsCount: number;
            isAvailable: boolean;
            createdAt: Date;
            updatedAt: Date;
            category: {
                id: string;
                name: string;
                slug: string;
            };
        };
    }>;
    findSimilar(identifier: string, query: ProductsQueryDto): Promise<{
        statusCode: number;
        message: string;
        data: {
            id: string;
            name: string;
            slug: string;
            description: string;
            price: number;
            image: string | null;
            rating: number;
            reviewsCount: number;
            isAvailable: boolean;
            createdAt: Date;
            updatedAt: Date;
            category: {
                id: string;
                name: string;
                slug: string;
            };
        }[];
    }>;
    update(id: string, dto: UpdateProductDto): Promise<{
        statusCode: number;
        message: string;
        data: {
            id: string;
            name: string;
            slug: string;
            description: string;
            price: number;
            image: string | null;
            rating: number;
            reviewsCount: number;
            isAvailable: boolean;
            createdAt: Date;
            updatedAt: Date;
            category: {
                id: string;
                name: string;
                slug: string;
            };
        };
    }>;
}
