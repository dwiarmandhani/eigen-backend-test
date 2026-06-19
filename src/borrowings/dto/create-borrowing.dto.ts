import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';


export class CreateBorrowingDto {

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