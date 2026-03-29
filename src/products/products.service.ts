import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { getLocale, type Locale } from '../common/locale';
import { PrismaService } from '../prisma/prisma.service';
import { ProductsQueryDto } from './dto/products-query.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: ProductsQueryDto) {
    const lang = getLocale(query.lang);
    const page = query.page;
    const limit = query.limit;
    const skip = (page - 1) * limit;

    const where: Prisma.ProductWhereInput = {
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

  async findOne(identifier: string, langParam?: string) {
    const lang = getLocale(langParam);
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
      throw new NotFoundException('Product not found');
    }

    return this.mapProduct(product, lang);
  }

  async findSimilar(identifier: string, langParam?: string) {
    const lang = getLocale(langParam);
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
      throw new NotFoundException('Product not found');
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

  async update(id: string, dto: UpdateProductDto) {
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
      throw new NotFoundException('Product not found');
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
        price:
          dto.price !== undefined ? new Prisma.Decimal(dto.price) : undefined,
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

  private mapProduct(
    product: Prisma.ProductGetPayload<{
      include: {
        category: {
          select: {
            id: true;
            nameRu: true;
            nameEn: true;
            nameUz: true;
            slug: true;
          };
        };
      };
    }>,
    lang: Locale,
  ) {
    return {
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
      description: this.getLocalizedValue(
        {
          ru: product.descriptionRu,
          en: product.descriptionEn,
          uz: product.descriptionUz,
        },
        lang,
      ),
      price: Number(product.price),
      image: product.image,
      rating: product.rating,
      reviewsCount: product.reviewsCount,
      isAvailable: product.isAvailable,
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
      category: {
        id: product.category.id,
        name: this.getLocalizedValue(
          {
            ru: product.category.nameRu,
            en: product.category.nameEn,
            uz: product.category.nameUz,
          },
          lang,
        ),
        slug: product.category.slug,
      },
    };
  }

  private getLocalizedValue(
    values: Record<Locale, string | null | undefined>,
    lang: Locale,
  ) {
    return values[lang] ?? values.ru ?? values.en ?? values.uz ?? '';
  }
}
