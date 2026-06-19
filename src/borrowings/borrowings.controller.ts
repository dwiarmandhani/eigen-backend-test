import { Body, Controller, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { BorrowingsService } from './borrowings.service';
import { CreateBorrowingDto } from './dto/create-borrowing.dto';
import { ReturnBorrowingDto } from './dto/return-borrowing.dto';

@ApiTags('Borrowings')
@Controller('borrowings')
export class BorrowingsController {

  constructor(
    private readonly borrowingsService: BorrowingsService,
  ) {}


  @Post()
  @ApiOperation({
    summary: 'Borrow a book',
  })
  create(
    @Body() dto: CreateBorrowingDto,
  ) {
    return this.borrowingsService.borrow(dto);
  }

  @Post('return')
  @ApiOperation({
    summary: 'Return a book',
  })
  returnBook(
    @Body() dto: ReturnBorrowingDto,
  ) {
    return this.borrowingsService.returnBook(dto);
  }
}