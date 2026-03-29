import { Injectable, NotFoundException } from '@nestjs/common';
import { getLocale, type Locale } from '../common/locale';
import { PrismaService } from '../prisma/prisma.service';
import { CategoriesQueryDto } from './dto/categories-query.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: CategoriesQueryDto) {
    const lang = getLocale(query.lang);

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
      name: this.getLocalizedValue(
        {
          ru: category.nameRu,
          en: category.nameEn,
          uz: category.nameUz,
        },
        lang,
      ),
      slug: category.slug,
      description: this.getLocalizedValue(
        {
          ru: category.descriptionRu,
          en: category.descriptionEn,
          uz: category.descriptionUz,
        },
        lang,
      ),
      isActive: category.isActive,
      productsCount: category._count.products,
      products: category.products?.map((product) => ({
        id: product.id,
        name: this.getLocalizedValue(
          {
            ru: product.nameRu,
            en: product.nameEn,
            uz: product.nameUz,
          },
          lang,
        ),
        slug: product.slug,
        price: Number(product.price),
        image: product.image,
        rating: product.rating,
        reviewsCount: product.reviewsCount,
        isAvailable: product.isAvailable,
      })),
    }));
  }

  async update(id: string, dto: UpdateCategoryDto) {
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
      throw new NotFoundException('Category not found');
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
      name: this.getLocalizedValue(
        {
          ru: updatedCategory.nameRu,
          en: updatedCategory.nameEn,
          uz: updatedCategory.nameUz,
        },
        'ru',
      ),
      slug: updatedCategory.slug,
      description: this.getLocalizedValue(
        {
          ru: updatedCategory.descriptionRu,
          en: updatedCategory.descriptionEn,
          uz: updatedCategory.descriptionUz,
        },
        'ru',
      ),
      isActive: updatedCategory.isActive,
      productsCount: updatedCategory._count.products,
    };
  }

  private getLocalizedValue(
    values: Record<Locale, string | null | undefined>,
    lang: Locale,
  ) {
    return values[lang] ?? values.ru ?? values.en ?? values.uz ?? '';
  }
}
