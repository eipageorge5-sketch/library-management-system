import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { BooksModule } from './books/books.module';
import { GenresModule } from './genres/genres.module';
import { BorrowRequestsModule } from './borrow-requests/borrow-requests.module'; // ← ADD THIS
import { BookingsModule } from './bookings/bookings.module'; // ← ADD THIS

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    UsersModule,
    BooksModule,
    GenresModule,
    BorrowRequestsModule, // ← ADD THIS
    BookingsModule, // ← ADD THIS
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}