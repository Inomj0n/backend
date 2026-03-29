import { PrismaService } from '../prisma/prisma.service';
import { ReviewsQueryDto } from './dto/reviews-query.dto';
export declare class ReviewsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(query: ReviewsQueryDto): Promise<{
        items: {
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
