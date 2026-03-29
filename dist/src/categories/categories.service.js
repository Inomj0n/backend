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
exports.CategoriesService = void 0;
const common_1 = require("@nestjs/common");
const locale_1 = require("../common/locale");
const prisma_service_1 = require("../prisma/prisma.service");
let CategoriesService = class CategoriesService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(query) {
        const lang = (0, locale_1.getLocale)(query.lang);
        const categories = await this.prisma.category.findMany({
            where: {
                isActive: true,
            },
            orderBy: {
                nameRu: 'asc',
            },
            include: {
                _count: {
                    select: {
                        products: {
                            where: {
                                isActive: true,
                            },
                        },
                    },
                },
                ...(query.includeProducts
                    ? {
                        products: {
                            where: {
                                isActive: true,
                            },
                            orderBy: {
                                createdAt: 'desc',
                            },
                            select: {
                                id: true,
                                nameRu: true,
                                nameEn: true,
                                nameUz: true,
                                slug: true,
                                price: true,
                                image: true,
                                rating: true,
                                reviewsCount: true,
                                isAvailable: true,
                            },
                        },
                    }
                    : {}),
            },
        });
        return categories.map((category) => ({
            id: category.id,
            name: this.getLocalizedValue({
                ru: category.nameRu,
                en: category.nameEn,
                uz: category.nameUz,
            }, lang),
            slug: category.slug,
            description: this.getLocalizedValue({
                ru: category.descriptionRu,
                en: category.descriptionEn,
                uz: category.descriptionUz,
            }, lang),
            isActive: category.isActive,
            productsCount: category._count.products,
            products: category.products?.map((product) => ({
                id: product.id,
                name: this.getLocalizedValue({
                    ru: product.nameRu,
                    en: product.nameEn,
                    uz: product.nameUz,
                }, lang),
                slug: product.slug,
                price: Number(product.price),
                image: product.image,
                rating: product.rating,
                reviewsCount: product.reviewsCount,
                isAvailable: product.isAvailable,
            })),
        }));
    }
    async update(id, dto) {
        const existingCategory = await this.prisma.category.findUnique({
            where: { id },
            include: {
                _count: {
                    select: {
                        products: {
                            where: {
                                isActive: true,
                            },
                        },
                    },
                },
            },
        });
        if (!existingCategory) {
            throw new common_1.NotFoundException('Category not found');
        }
        const updatedCategory = await this.prisma.category.update({
            where: { id },
            data: {
                nameRu: dto.nameRu,
                nameEn: dto.nameEn,
                nameUz: dto.nameUz,
                slug: dto.slug,
                descriptionRu: dto.descriptionRu,
                descriptionEn: dto.descriptionEn,
                descriptionUz: dto.descriptionUz,
                isActive: dto.isActive,
            },
            include: {
                _count: {
                    select: {
                        products: {
                            where: {
                                isActive: true,
                            },
                        },
                    },
                },
            },
        });
        return {
            id: updatedCategory.id,
            name: this.getLocalizedValue({
                ru: updatedCategory.nameRu,
                en: updatedCategory.nameEn,
                uz: updatedCategory.nameUz,
            }, 'ru'),
            slug: updatedCategory.slug,
            description: this.getLocalizedValue({
                ru: updatedCategory.descriptionRu,
                en: updatedCategory.descriptionEn,
                uz: updatedCategory.descriptionUz,
            }, 'ru'),
            isActive: updatedCategory.isActive,
            productsCount: updatedCategory._count.products,
        };
    }
    getLocalizedValue(values, lang) {
        return values[lang] ?? values.ru ?? values.en ?? values.uz ?? '';
    }
};
exports.CategoriesService = CategoriesService;
exports.CategoriesService = CategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CategoriesService);
//# sourceMappingURL=categories.service.js.map