import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BooksService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll() {
    const books = await this.prisma.book.findMany({
      include: {
        borrowings: {
          where: {
            status: 'BORROWED',
          },
        },
      },
    });

    return books.map((book) => ({
      code: book.code,
      title: book.title,
      author: book.author,
      availableStock:
        book.stock - book.borrowings.length,
    }));
  }
}