import { Injectable, NotFoundException } from '@nestjs/common';
import { getLocale, type Locale } from '../common/locale';
import { PrismaService } from '../prisma/prisma.service';
import { NewsQueryDto } from './dto/news-query.dto';
import { UpdateNewsDto } from './dto/update-news.dto';

@Injectable()
export class NewsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: NewsQueryDto) {
    const lang = getLocale(query.lang);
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
                  mode: 'insensitive' as const,
                },
              },
              {
                titleEn: {
                  contains: query.search,
                  mode: 'insensitive' as const,
                },
              },
              {
                titleUz: {
                  contains: query.search,
                  mode: 'insensitive' as const,
                },
              },
              {
                descriptionRu: {
                  contains: query.search,
                  mode: 'insensitive' as const,
                },
              },
              {
                descriptionEn: {
                  contains: query.search,
                  mode: 'insensitive' as const,
                },
              },
              {
                descriptionUz: {
                  contains: query.search,
                  mode: 'insensitive' as const,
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
        title: this.getLocalizedValue(
          {
            ru: item.titleRu,
            en: item.titleEn,
            uz: item.titleUz,
          },
          lang,
        ),
        image: item.image,
        description: this.getLocalizedValue(
          {
            ru: item.descriptionRu,
            en: item.descriptionEn,
            uz: item.descriptionUz,
          },
          lang,
        ),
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

  async update(id: string, dto: UpdateNewsDto) {
    const existingNews = await this.prisma.news.findUnique({
      where: { id },
    });

    if (!existingNews) {
      throw new NotFoundException('News not found');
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
      title: this.getLocalizedValue(
        {
          ru: updatedNews.titleRu,
          en: updatedNews.titleEn,
          uz: updatedNews.titleUz,
        },
        'ru',
      ),
      image: updatedNews.image,
      description: this.getLocalizedValue(
        {
          ru: updatedNews.descriptionRu,
          en: updatedNews.descriptionEn,
          uz: updatedNews.descriptionUz,
        },
        'ru',
      ),
      createdAt: updatedNews.createdAt,
      updatedAt: updatedNews.updatedAt,
      author: updatedNews.author,
    };
  }

  private getLocalizedValue(
    values: Record<Locale, string | null | undefined>,
    lang: Locale,
  ) {
    return values[lang] ?? values.ru ?? values.en ?? values.uz ?? '';
  }
}
