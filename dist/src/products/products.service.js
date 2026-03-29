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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const locale_1 = require("../common/locale");
const prisma_service_1 = require("../prisma/prisma.service");
let ProductsService = class ProductsService {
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
            ...(query.availableOnly ? { isAvailable: true } : {}),
            ...(query.search
                ? {
                    OR: [
                        {
                            nameRu: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                        {
                            nameEn: {
                                contains: query.search,
                                mode: 'insensitive',
                            },
                        },
                        {
                            nameUz: {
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
            ...(query.category
                ? {
                    category: {
                        OR: [
                            { slug: query.category },
                            { nameRu: { equals: query.category, mode: 'insensitive' } },
                            { nameEn: { equals: query.category, mode: 'insensitive' } },
                            { nameUz: { equals: query.category, mode: 'insensitive' } },
                        ],
                    },
                }
                : {}),
        };
        const [items, total] = await this.prisma.$transaction([
            this.prisma.product.findMany({
                where,
                skip,
                take: limit,
                orderBy: {
                    createdAt: 'desc',
                },
                include: {
                    category: {
                        select: {
                            id: true,
                            nameRu: true,
                            nameEn: true,
                            nameUz: true,
                            slug: true,
                        },
                    },
                },
            }),
            this.prisma.product.count({ where }),
        ]);
        return {
            items: items.map((product) => this.mapProduct(product, lang)),
            meta: {
                total,
                page,
                limit,
                pageCount: Math.ceil(total / limit) || 1,
            },
        };
    }
    async findOne(identifier, langParam) {
        const lang = (0, locale_1.getLocale)(langParam);
        const product = await this.prisma.product.findFirst({
            where: {
                isActive: true,
                OR: [{ id: identifier }, { slug: identifier }],
            },
            include: {
                category: {
                    select: {
                        id: true,
                        nameRu: true,
                        nameEn: true,
                        nameUz: true,
                        slug: true,
                    },
                },
            },
        });
        if (!product) {
            throw new common_1.NotFoundException('Product not found');
        }
        return this.mapProduct(product, lang);
    }
    async findSimilar(identifier, langParam) {
        const lang = (0, locale_1.getLocale)(langParam);
        const product = await this.prisma.product.findFirst({
            where: {
                isActive: true,
                OR: [{ id: identifier }, { slug: identifier }],
            },
            select: {
                id: true,
                categoryId: true,
            },
        });
        if (!product) {
            throw new common_1.NotFoundException('Product not found');
        }
        const similarProducts = await this.prisma.product.findMany({
            where: {
                isActive: true,
                categoryId: product.categoryId,
                NOT: {
                    id: product.id,
                },
            },
            take: 8,
            orderBy: [{ rating: 'desc' }, { createdAt: 'desc' }],
            include: {
                category: {
                    select: {
                        id: true,
                        nameRu: true,
                        nameEn: true,
                        nameUz: true,
                        slug: true,
                    },
                },
            },
        });
        return similarProducts.map((item) => this.mapProduct(item, lang));
    }
    async update(id, dto) {
        const existingProduct = await this.prisma.product.findUnique({
            where: { id },
            include: {
                category: {
                    select: {
                        id: true,
                        nameRu: true,
                        nameEn: true,
                        nameUz: true,
                        slug: true,
                    },
                },
            },
        });
        if (!existingProduct) {
            throw new common_1.NotFoundException('Product not found');
        }
        const updatedProduct = await this.prisma.product.update({
            where: { id },
            data: {
                nameRu: dto.nameRu,
                nameEn: dto.nameEn,
                nameUz: dto.nameUz,
                slug: dto.slug,
                descriptionRu: dto.descriptionRu,
                descriptionEn: dto.descriptionEn,
                descriptionUz: dto.descriptionUz,
                price: dto.price !== undefined ? new client_1.Prisma.Decimal(dto.price) : undefined,
                image: dto.image,
                rating: dto.rating,
                reviewsCount: dto.reviewsCount,
                isAvailable: dto.isAvailable,
                isActive: dto.isActive,
                categoryId: dto.categoryId,
            },
            include: {
                category: {
                    select: {
                        id: true,
                        nameRu: true,
                        nameEn: true,
                        nameUz: true,
                        slug: true,
                    },
                },
            },
        });
        return this.mapProduct(updatedProduct, 'ru');
    }
    mapProduct(product, lang) {
        return {
            id: product.id,
            name: this.getLocalizedValue({
                ru: product.nameRu,
                en: product.nameEn,
                uz: product.nameUz,
            }, lang),
            slug: product.slug,
            description: this.getLocalizedValue({
                ru: product.descriptionRu,
                en: product.descriptionEn,
                uz: product.descriptionUz,
            }, lang),
            price: Number(product.price),
            image: product.image,
            rating: product.rating,
            reviewsCount: product.reviewsCount,
            isAvailable: product.isAvailable,
            createdAt: product.createdAt,
            updatedAt: product.updatedAt,
            category: {
                id: product.category.id,
                name: this.getLocalizedValue({
                    ru: product.category.nameRu,
                    en: product.category.nameEn,
                    uz: product.category.nameUz,
                }, lang),
                slug: product.category.slug,
            },
        };
    }
    getLocalizedValue(values, lang) {
        return values[lang] ?? values.ru ?? values.en ?? values.uz ?? '';
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ProductsService);
//# sourceMappingURL=products.service.js.map