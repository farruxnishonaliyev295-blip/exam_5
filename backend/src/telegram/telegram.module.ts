import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Book } from '../books/book.model';
import { Borrow } from '../borrows/borrow.model';
import { User } from '../users/user.model';
import { ConsoleTelegramAdapter } from './console-telegram.adapter';
import { TelegramBotApiAdapter } from './telegram-bot-api.adapter';
import { TelegramService } from './telegram.service';

@Module({
  imports: [SequelizeModule.forFeature([User, Book, Borrow])],
  providers: [ConsoleTelegramAdapter, TelegramBotApiAdapter, TelegramService],
  exports: [TelegramService],
})
export class TelegramModule {}
