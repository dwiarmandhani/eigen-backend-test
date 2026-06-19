import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MembersService {

  constructor(
    private readonly prisma: PrismaService,
  ) {}

  async findAll() {

    const members = await this.prisma.member.findMany({
      include: {
        borrowings: {
          where: {
            status: 'BORROWED',
          },
        },
      },
    });


    return members.map((member) => ({
      code: member.code,
      name: member.name,
      borrowedBooks: member.borrowings.length,
    }));

  }
}