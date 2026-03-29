import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { paginatedResponse, successResponse } from '../common/api-response';
import { ProductsQueryDto } from './dto/products-query.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  async findAll(@Query() query: ProductsQueryDto) {
    const result = await this.productsService.findAll(query);
    return paginatedResponse(result.items, result.meta);
  }

  @Get(':identifier')
  async findOne(
    @Param('identifier') identifier: string,
    @Query() query: ProductsQueryDto,
  ) {
    const product = await this.productsService.findOne(identifier, query.lang);
    return successResponse(product);
  }

  @Get(':identifier/similar')
  async findSimilar(
    @Param('identifier') identifier: string,
    @Query() query: ProductsQueryDto,
  ) {
    const products = await this.productsService.findSimilar(
      identifier,
      query.lang,
    );
    return successResponse(products);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateProductDto) {
    const product = await this.productsService.update(id, dto);
    return successResponse(product);
  }
}
