import { PrismaService } from '../prisma/prisma.service';
import { CategoriesQueryDto } from './dto/categories-query.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
export declare class CategoriesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(query: CategoriesQueryDto): Promise<{
        id: string;
        name: string;
        slug: string;
        description: string;
        isActive: boolean;
        productsCount: number;
        products: {
            id: string;
            name: string;
            slug: string;
            price: number;
            image: string | null;
            rating: number;
            reviewsCount: number;
            isAvailable: boolean;
        }[];
    }[]>;
    update(id: string, dto: UpdateCategoryDto): Promise<{
        id: string;
        name: string;
        slug: string;
        description: string;
        isActive: boolean;
        productsCount: number;
    }>;
    private getLocalizedValue;
}
