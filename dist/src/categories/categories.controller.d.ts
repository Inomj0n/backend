import { CategoriesService } from './categories.service';
import { CategoriesQueryDto } from './dto/categories-query.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    findAll(query: CategoriesQueryDto): Promise<{
        statusCode: number;
        message: string;
        data: {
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
        }[];
    }>;
    update(id: string, dto: UpdateCategoryDto): Promise<{
        statusCode: number;
        message: string;
        data: {
            id: string;
            name: string;
            slug: string;
            description: string;
            isActive: boolean;
            productsCount: number;
        };
    }>;
}
