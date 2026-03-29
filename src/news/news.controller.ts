import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { paginatedResponse, successResponse } from '../common/api-response';
import { NewsQueryDto } from './dto/news-query.dto';
import { UpdateNewsDto } from './dto/update-news.dto';
import { NewsService } from './news.service';

@Controller('news')
export class NewsController {
  constructor(private readonly newsService: NewsService) {}

  @Get()
  async findAll(@Query() query: NewsQueryDto) {
    const result = await this.newsService.findAll(query);
    return paginatedResponse(result.items, result.meta);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateNewsDto) {
    const item = await this.newsService.update(id, dto);
    return successResponse(item);
  }
}
