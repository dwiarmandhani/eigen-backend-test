import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';


export class ReturnBorrowingDto {

  @ApiProperty({
    example: 'M001',
  })
  @IsString()
  @IsNotEmpty()
  memberCode!: string;


  @ApiProperty({
    example: 'JK-45',
  })
  @IsString()
  @IsNotEmpty()
  bookCode!: string;

}