"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewsService = void 0;
const common_1 = require("@nestjs/common");
const locale_1 = require("../common/locale");
const prisma_service_1 = require("../prisma/prisma.service");
let NewsService = class NewsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(query) {
        const lang = (0, locale_1.getLocale)(query.lang);
        const page = query.page;
        const limit = query.limit;
        const skip = (page - 1) * limit;
        const where = {
            isActive: true,
            ...(query.search
                ? {
                    OR: [
                        {
                            titleRu: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                        {
                            titleEn: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                        {
                            titleUz: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                        {
                            descriptionRu: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                        {
                            descriptionEn: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                        {
                            descriptionUz: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                    ],
                }
                : {}),
        };
        const [items, total] = await this.prisma.$transaction([
            this.prisma.news.findMany({
                where,
                skip,
                take: limit,
                orderBy: {
                    createdAt: 'desc',
                },
                include: {
                    author: {
                        select: {
                            id: true,
                            firstName: true,
                            lastName: true,
                            avatar: true,
                            position: true,
                        },
                    },
                },
            }),
            this.prisma.news.count({ where }),
        ]);
        return {
            items: items.map((item) => ({
                id: item.id,
                title: this.getLocalizedValue({
                    ru: item.titleRu,
                    en: item.titleEn,
                    uz: item.titleUz,
                }, lang),
                image: item.image,
                description: this.getLocalizedValue({
                    ru: item.descriptionRu,
                    en: item.descriptionEn,
                    uz: item.descriptionUz,
                }, lang),
                createdAt: item.createdAt,
                updatedAt: item.updatedAt,
                author: item.author,
            })),
            meta: {
                total,
                page,
                limit,
                pageCount: Math.ceil(total / limit) || 1,
            },
        };
    }
    async update(id, dto) {
        const existingNews = await this.prisma.news.findUnique({
            where: { id },
        });
        if (!existingNews) {
            throw new common_1.NotFoundException('News not found');
        }
        const updatedNews = await this.prisma.news.update({
            where: { id },
            data: {
                titleRu: dto.titleRu,
                titleEn: dto.titleEn,
                titleUz: dto.titleUz,
                image: dto.image,
                descriptionRu: dto.descriptionRu,
                descriptionEn: dto.descriptionEn,
                descriptionUz: dto.descriptionUz,
                isActive: dto.isActive,
                authorId: dto.authorId,
            },
            include: {
                author: {
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        avatar: true,
                        position: true,
                    },
                },
            },
        });
        return {
            id: updatedNews.id,
            title: this.getLocalizedValue({
                ru: updatedNews.titleRu,
                en: updatedNews.titleEn,
                uz: updatedNews.titleUz,
            }, 'ru'),
            image: updatedNews.image,
            description: this.getLocalizedValue({
                ru: updatedNews.descriptionRu,
                en: updatedNews.descriptionEn,
                uz: updatedNews.descriptionUz,
            }, 'ru'),
            createdAt: updatedNews.createdAt,
            updatedAt: updatedNews.updatedAt,
            author: updatedNews.author,
        };
    }
    getLocalizedValue(values, lang) {
        return values[lang] ?? values.ru ?? values.en ?? values.uz ?? '';
    }
};
exports.NewsService = NewsService;
exports.NewsService = NewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], NewsService);
//# sourceMappingURL=news.service.js.map