import { ReviewsQueryDto } from './dto/reviews-query.dto';
import { ReviewsService } from './reviews.service';
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
    findAll(query: ReviewsQueryDto): Promise<{
        statusCode: number;
        message: string;
        data: {
            product: {
                id: string;
                name: string;
                slug: string;
            };
            author: {
                id: string;
                firstName: string;
                lastName: string | null;
                avatar: string | null;
            };
            id: string;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
            authorId: string;
            rating: number;
            comment: string | null;
            productId: string;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            pageCount: number;
        };
    }>;
}
