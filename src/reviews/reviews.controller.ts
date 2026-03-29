import { Controller, Get, Query } from '@nestjs/common';
import { paginatedResponse } from '../common/api-response';
import { ReviewsQueryDto } from './dto/reviews-query.dto';
import { ReviewsService } from './reviews.service';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get()
  async findAll(@Query() query: ReviewsQueryDto) {
    const result = await this.reviewsService.findAll(query);
    return paginatedResponse(result.items, result.meta);
  }
}
