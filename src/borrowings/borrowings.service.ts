import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowingDto } from './dto/create-borrowing.dto';
import { ReturnBorrowingDto } from './dto/return-borrowing.dto';

@Injectable()
export class BorrowingsService {

  constructor(
    private readonly prisma: PrismaService,
  ) {}


  async borrow(
    dto: CreateBorrowingDto,
  ) {

    const {
      memberCode,
      bookCode,
    } = dto;


    // 1. Cek member
    const member =
      await this.prisma.member.findUnique({
        where: {
          code: memberCode,
        },
      });


    if (!member) {
      throw new NotFoundException(
        'Member not found',
      );
    }



    // 2. Cek book
    const book =
      await this.prisma.book.findUnique({
        where: {
          code: bookCode,
        },
      });


    if (!book) {
      throw new NotFoundException(
        'Book not found',
      );
    }



    // 3. Cek penalty member

    if (
      member.penaltyUntil &&
      member.penaltyUntil > new Date()
    ) {

      throw new BadRequestException(
        'Member is currently penalized',
      );

    }



    // 4. Cek jumlah buku yang sedang dipinjam

    const borrowedCount =
      await this.prisma.borrowing.count({
        where: {
          memberId: member.id,
          status: 'BORROWED',
        },
      });


    if (borrowedCount >= 2) {

      throw new BadRequestException(
        'Member cannot borrow more than 2 books',
      );

    }



    // 5. Cek buku sedang dipinjam

    const activeBorrow =
      await this.prisma.borrowing.findFirst({
        where: {
          bookId: book.id,
          status: 'BORROWED',
        },
      });


    if (activeBorrow) {

      throw new BadRequestException(
        'Book is currently borrowed',
      );

    }



    // 6. Buat transaksi peminjaman

    const borrowing =
      await this.prisma.borrowing.create({

        data: {

          memberId: member.id,

          bookId: book.id,

          borrowDate: new Date(),

          status: 'BORROWED',

        },

        include: {
          member: true,
          book: true,
        },

      });



    return {

      message:
        'Book borrowed successfully',


      data: {

        member:
          borrowing.member.name,


        book:
          borrowing.book.title,


        borrowDate:
          borrowing.borrowDate,

      },

    };

  }

  async returnBook(
    dto: ReturnBorrowingDto,
    ) {

    const {
        memberCode,
        bookCode,
    } = dto;


    // 1. Cari member

    const member =
        await this.prisma.member.findUnique({
        where: {
            code: memberCode,
        },
        });


    if (!member) {
        throw new NotFoundException(
        'Member not found',
        );
    }



    // 2. Cari buku

    const book =
        await this.prisma.book.findUnique({
        where:{
            code: bookCode,
        },
        });


    if (!book) {
        throw new NotFoundException(
        'Book not found',
        );
    }



    // 3. Cari transaksi aktif

    const borrowing =
        await this.prisma.borrowing.findFirst({
        where:{
            memberId: member.id,
            bookId: book.id,
            status:'BORROWED',
        },
        });



    if (!borrowing) {

        throw new BadRequestException(
        'Book was not borrowed by this member',
        );

    }



    // 4. Hitung lama pinjam

    const returnDate = new Date();


    const diffTime =
        returnDate.getTime()
        -
        borrowing.borrowDate.getTime();


    const diffDays =
        Math.ceil(
        diffTime /
        (1000 * 60 * 60 * 24)
        );



    let penaltyUntil: Date | null = null;



    // 5. Jika lebih dari 7 hari

    if(diffDays > 7){

        penaltyUntil =
        new Date();


        penaltyUntil.setDate(
        penaltyUntil.getDate() + 3
        );


    }



    // 6. Update transaksi


    await this.prisma.borrowing.update({

        where:{
        id: borrowing.id,
        },


        data:{

        status:'RETURNED',

        returnDate,

        },

    });



    // 7. Update penalty member


    if(penaltyUntil){

        await this.prisma.member.update({

        where:{
            id:member.id,
        },


        data:{
            penaltyUntil,
        },

        });

    }



    return {

        message:
        'Book returned successfully',


        penalty:
        penaltyUntil
        ? 'Member got penalty for 3 days'
        : null,

    };

    }

}