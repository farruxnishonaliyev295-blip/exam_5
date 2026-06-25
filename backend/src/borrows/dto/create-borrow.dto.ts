import { ApiProperty } from '@nestjs/swagger';
import { IsInt, Min } from 'class-validator';

export class CreateBorrowDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  bookId: number;
}
