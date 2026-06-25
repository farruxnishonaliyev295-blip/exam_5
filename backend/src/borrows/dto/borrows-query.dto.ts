import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class BorrowsQueryDto {
  @ApiPropertyOptional({ example: 'active' })
  @IsOptional()
  @IsString()
  status?: 'active' | 'returned' | 'all';

  @ApiPropertyOptional({ example: '1' })
  @IsOptional()
  @IsString()
  userId?: string;

  @ApiPropertyOptional({ example: '1' })
  @IsOptional()
  @IsString()
  bookId?: string;
}
