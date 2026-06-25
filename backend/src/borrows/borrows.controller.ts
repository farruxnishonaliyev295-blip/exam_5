import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { UserRole } from '../common/enums/user-role.enum';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { BorrowsService } from './borrows.service';
import { BorrowsQueryDto } from './dto/borrows-query.dto';
import { CreateBorrowDto } from './dto/create-borrow.dto';

@ApiTags('borrows')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('borrows')
export class BorrowsController {
  constructor(private readonly borrowsService: BorrowsService) {}

  @Post()
  @Roles(UserRole.MEMBER)
  @ApiOperation({ summary: 'Member: borrow book' })
  borrow(@CurrentUser() user: { id: number }, @Body() dto: CreateBorrowDto) {
    return this.borrowsService.borrowBook(user.id, dto.bookId);
  }

  @Patch(':id/return')
  @Roles(UserRole.MEMBER)
  @ApiOperation({ summary: 'Member: return own active borrow' })
  return(@CurrentUser() user: { id: number }, @Param('id') id: string) {
    return this.borrowsService.returnBook(user.id, Number(id));
  }

  @Get('me')
  @Roles(UserRole.MEMBER, UserRole.ADMIN)
  @ApiOperation({ summary: 'View current user borrow records' })
  getMyBorrows(@CurrentUser() user: { id: number }) {
    return this.borrowsService.getMyBorrows(user.id);
  }

  @Get()
  @Roles(UserRole.ADMIN)
  @ApiOperation({ summary: 'Admin: view all borrow records' })
  getAllBorrows(@Query() query: BorrowsQueryDto) {
    return this.borrowsService.getAllBorrows(query);
  }
}
