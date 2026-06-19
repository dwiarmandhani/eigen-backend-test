import { Test, TestingModule } from '@nestjs/testing';
import { BorrowingsService } from './borrowings.service';
import { PrismaService } from '../prisma/prisma.service';


describe('BorrowingsService', () => {

  let service: BorrowingsService;
  let prisma: any;


  beforeEach(async () => {

    const module: TestingModule =
      await Test.createTestingModule({

        providers: [

          BorrowingsService,

          {
            provide: PrismaService,

            useValue: {

              member: {
                findUnique: jest.fn(),
                update: jest.fn(),
              },

              book: {
                findUnique: jest.fn(),
              },

              borrowing: {
                count: jest.fn(),
                findFirst: jest.fn(),
                create: jest.fn(),
                update: jest.fn(),
              },

            },

          },

        ],

      }).compile();


    service =
      module.get<BorrowingsService>(
        BorrowingsService,
      );


    prisma =
      module.get<PrismaService>(
        PrismaService,
      );

  });



  it('should be defined', () => {

    expect(service)
      .toBeDefined();

  });

  it('should borrow book successfully', async () => {


    const prisma = {
      member: {
        findUnique: jest.fn()
          .mockResolvedValue({
            id: 1,
            code: 'M001',
            name: 'Angga',
            penaltyUntil: null,
          }),
      },

      book: {
        findUnique: jest.fn()
          .mockResolvedValue({
            id: 1,
            code: 'JK-45',
            title: 'Harry Potter',
          }),
      },

      borrowing: {
        count: jest.fn()
          .mockResolvedValue(0),

        findFirst: jest.fn()
          .mockResolvedValue(null),

        create: jest.fn()
          .mockResolvedValue({
            member:{
              name:'Angga'
            },
            book:{
              title:'Harry Potter'
            },
            borrowDate:new Date(),
          }),
      },
    };


  });
  it('should reject penalized member', async () => {


    prisma.member.findUnique
      .mockResolvedValue({

        id: 1,
        code: 'M001',
        name: 'Angga',

        penaltyUntil:
          new Date('2026-12-31'),

      });


    prisma.book.findUnique
      .mockResolvedValue({

        id: 1,
        code: 'JK-45',
        title: 'Harry Potter',
        stock: 1,

      });



    await expect(

      service.borrow({

        memberCode: 'M001',

        bookCode: 'JK-45',

      })

    )
    .rejects
    .toThrow(

      'Member is currently penalized'

    );


  });
  it('should reject member borrowing more than 2 books', async () => {


    prisma.member.findUnique
      .mockResolvedValue({

        id:1,
        code:'M001',
        penaltyUntil:null,

      });


    prisma.book.findUnique
      .mockResolvedValue({

        id:1,
        code:'JK-45',

      });


    prisma.borrowing.count
      .mockResolvedValue(2);



    await expect(

      service.borrow({

        memberCode:'M001',

        bookCode:'JK-45',

      })

    )
    .rejects
    .toThrow(
      'Member cannot borrow more than 2 books'
    );


  });
  it('should reject borrowed book', async () => {


    prisma.member.findUnique
      .mockResolvedValue({

        id:1,
        penaltyUntil:null,

      });



    prisma.book.findUnique
      .mockResolvedValue({

        id:1,
        code:'JK-45',

      });



    prisma.borrowing.count
      .mockResolvedValue(0);



    prisma.borrowing.findFirst
      .mockResolvedValue({

        id:10,
        bookId:1,

      });



    await expect(

      service.borrow({

        memberCode:'M001',

        bookCode:'JK-45',

      })

    )
    .rejects
    .toThrow(
      'Book is currently borrowed'
    );


  });
  it('should return book successfully', async () => {


    prisma.member.findUnique
      .mockResolvedValue({

        id:1,
        code:'M001',
        name:'Angga',

      });



    prisma.book.findUnique
      .mockResolvedValue({

        id:1,
        code:'JK-45',
        title:'Harry Potter',
        stock:1,

      });



    prisma.borrowing.findFirst
      .mockResolvedValue({

        id:1,

        memberId:1,

        bookId:1,

        borrowDate:
          new Date(),

        returnedAt:null,

      });



    prisma.borrowing.update
      .mockResolvedValue({

        id:1,

        returnedAt:
          new Date(),

      });



    const result =
      await service.returnBook({

        memberCode:'M001',

        bookCode:'JK-45',

      });



    expect(result.message)
      .toBe(
        'Book returned successfully'
      );


  });
});