import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { BooksModule } from './books/books.module';
import { MembersModule } from './members/members.module';
import { BorrowingsModule } from './borrowings/borrowings.module';

@Module({
  imports: [
    PrismaModule,
    BooksModule,
    MembersModule,
    BorrowingsModule,
  ],
})
export class AppModule {}