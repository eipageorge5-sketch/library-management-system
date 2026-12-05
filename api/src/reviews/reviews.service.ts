import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async createReview(userId: number, bookId: number, rating: number, comment: string) {
    return this.prisma.review.create({
      data: { userId, bookId, rating, comment },
    });
  }

  async getReviewsByBookId(bookId: number) {
    return this.prisma.review.findMany({
      where: { bookId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
