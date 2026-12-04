import { IsInt, IsString, IsOptional, IsDateString } from 'class-validator';

export class CreateBorrowRequestDto {
  @IsInt()
  userId: number;

  @IsInt()
  bookId: number;

  @IsString()
  bookTitle: string;

  @IsString()
  bookAuthor: string;

  @IsOptional()
  @IsDateString()
  dueDate?: string; // Optional: service will default to 14 days from now if not provided
}