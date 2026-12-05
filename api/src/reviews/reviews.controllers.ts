import { Controller, Post, Get, Param, Body, UseGuards } from '@nestjs/common';
import { ReviewsService } from './reviews.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() body: { userId: number; bookId: number; rating: number; comment: string }) {
    return this.reviewsService.createReview(body.userId, body.bookId, body.rating, body.comment);
  }

  @Get(':bookId')
  getReviews(@Param('bookId') bookId: string) {
    return this.reviewsService.getReviewsByBookId(Number(bookId));
  }
}