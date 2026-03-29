import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { successResponse } from '../common/api-response';
import { CategoriesService } from './categories.service';
import { CategoriesQueryDto } from './dto/categories-query.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Get()
  async findAll(@Query() query: CategoriesQueryDto) {
    const categories = await this.categoriesService.findAll(query);
    return successResponse(categories);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateCategoryDto) {
    const category = await this.categoriesService.update(id, dto);
    return successResponse(category);
  }
}
