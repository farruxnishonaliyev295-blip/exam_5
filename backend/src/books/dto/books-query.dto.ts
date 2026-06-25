import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class BooksQueryDto {
  @ApiPropertyOptional({ example: '1' })
  @IsOptional()
  @IsString()
  page?: string;

  @ApiPropertyOptional({ example: '10' })
  @IsOptional()
  @IsString()
  limit?: string;

  @ApiPropertyOptional({ example: 'clean' })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({ example: 'title:asc' })
  @IsOptional()
  @IsString()
  sort?: string;
}
