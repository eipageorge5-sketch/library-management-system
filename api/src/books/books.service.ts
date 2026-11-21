import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateBookDto) {
    // Check if ISBN already exists
    const existing = await this.prisma.book.findUnique({
      where: { isbn: dto.isbn },
    });
    if (existing) {
      throw new ConflictException('Book with this ISBN already exists');
    }

    return this.prisma.book.create({
      data: {
        ...dto,
        availableCopies: dto.totalCopies, // Set available = total on creation
      },
      include: { genre: true },
    });
  }

  async findAll(genreId?: string, search?: string, page?: string, limit?: string) {
    // Build the where clause dynamically
    const where: any = {};

    // Filter by genre if provided
    if (genreId) {
      where.genreId = Number(genreId);
    }

    // Search by title or author (case-insensitive)
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { author: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Pagination
    const currentPage = Number(page) || 1;
    const itemsPerPage = Number(limit) || 10;
    const skip = (currentPage - 1) * itemsPerPage;

    const [books, total] = await this.prisma.$transaction([
      this.prisma.book.findMany({
        where,
        include: { genre: true },
        skip,
        take: itemsPerPage,
        orderBy: { id: 'desc' },
      }),
      this.prisma.book.count({ where }),
    ]);

    return {
      data: books,
      meta: {
        total,
        page: currentPage,
        limit: itemsPerPage,
        totalPages: Math.ceil(total / itemsPerPage),
      },
    };
  }

  async findOne(id: number) {
    const book = await this.prisma.book.findUnique({
      where: { id },
      include: { genre: true },
    });
    if (!book) {
      throw new NotFoundException(`Book ${id} not found`);
    }
    return book;
  }

  async update(id: number, dto: UpdateBookDto) {
    // Check if book exists
    await this.findOne(id);

    return this.prisma.book.update({
      where: { id },
      data: dto,
      include: { genre: true },
    });
  }

  async remove(id: number) {
    // Check if book exists
    await this.findOne(id);

    return this.prisma.book.delete({ where: { id } });
  }
}