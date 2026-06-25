import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString, Min, MinLength } from 'class-validator';

export class CreateBookDto {
  @ApiProperty({ example: 'Clean Code' })
  @IsString()
  @MinLength(1)
  title: string;

  @ApiProperty({ example: 'Robert C. Martin' })
  @IsString()
  @MinLength(1)
  author: string;

  @ApiProperty({ example: '9780132350884' })
  @IsString()
  @MinLength(3)
  isbn: string;

  @ApiProperty({ example: 2008 })
  @IsInt()
  @Min(0)
  publishedYear: number;

  @ApiProperty({ example: 4 })
  @IsInt()
  @Min(0)
  availableCopies: number;
}
