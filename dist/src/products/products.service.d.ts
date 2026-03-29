import { PrismaService } from '../prisma/prisma.service';
import { ProductsQueryDto } from './dto/products-query.dto';
import { UpdateProductDto } from './dto/update-product.dto';
export declare class ProductsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(query: ProductsQueryDto): Promise<{
        items: {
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
    findOne(identifier: string, langParam?: string): Promise<{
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
    }>;
    findSimilar(identifier: string, langParam?: string): Promise<{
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
    }[]>;
    update(id: string, dto: UpdateProductDto): Promise<{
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
    }>;
    private mapProduct;
    private getLocalizedValue;
}
