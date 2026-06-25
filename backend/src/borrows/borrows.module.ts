import { Module, forwardRef } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Book } from '../books/book.model';
import { BooksModule } from '../books/books.module';
import { MailModule } from '../mail/mail.module';
import { TelegramModule } from '../telegram/telegram.module';
import { UsersModule } from '../users/users.module';
import { Borrow } from './borrow.model';
import { BorrowsController } from './borrows.controller';
import { BorrowsService } from './borrows.service';

@Module({
  imports: [
    SequelizeModule.forFeature([Borrow, Book]),
    UsersModule,
    BooksModule,
    MailModule,
    forwardRef(() => TelegramModule),
  ],
  controllers: [BorrowsController],
  providers: [BorrowsService],
  exports: [BorrowsService, SequelizeModule],
})
export class BorrowsModule {}
