import { PrismaService } from '../prisma/prisma.service';
import { NewsQueryDto } from './dto/news-query.dto';
import { UpdateNewsDto } from './dto/update-news.dto';
export declare class NewsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(query: NewsQueryDto): Promise<{
        items: {
            id: string;
            title: string;
            image: string | null;
            description: string;
            createdAt: Date;
            updatedAt: Date;
            author: {
                id: string;
                firstName: string;
                lastName: string | null;
                avatar: string | null;
                position: string | null;
            };
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            pageCount: number;
        };
    }>;
    update(id: string, dto: UpdateNewsDto): Promise<{
        id: string;
        title: string;
        image: string | null;
        description: string;
        createdAt: Date;
        updatedAt: Date;
        author: {
            id: string;
            firstName: string;
            lastName: string | null;
            avatar: string | null;
            position: string | null;
        };
    }>;
    private getLocalizedValue;
}
