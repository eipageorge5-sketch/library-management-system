import { IsInt, IsDateString } from 'class-validator';

export class CreateBookingDto {
  @IsInt()
  userId: number;

  @IsInt()
  spaceId: number;

  @IsDateString()
  date: string; // e.g., "2026-01-15"

  @IsDateString()
  startTime: string; // e.g., "2026-01-15T10:00:00Z"

  @IsDateString()
  endTime: string; // e.g., "2026-01-15T12:00:00Z"
}