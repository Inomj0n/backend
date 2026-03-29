import { NewsQueryDto } from './dto/news-query.dto';
import { UpdateNewsDto } from './dto/update-news.dto';
import { NewsService } from './news.service';
export declare class NewsController {
    private readonly newsService;
    constructor(newsService: NewsService);
    findAll(query: NewsQueryDto): Promise<{
        statusCode: number;
        message: string;
        data: {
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
        statusCode: number;
        message: string;
        data: {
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
        };
    }>;
}
