import { IsOptional, IsString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UsersQueryDto {
  @ApiPropertyOptional({ example: 'ada' })
  @IsOptional()
  @IsString()
  search?: string;
}
