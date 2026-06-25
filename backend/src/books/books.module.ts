import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Borrow } from '../borrows/borrow.model';
import { CacheModule } from '../cache/cache.module';
import { UploadsModule } from '../uploads/uploads.module';
import { Book } from './book.model';
import { BooksController } from './books.controller';
import { BooksService } from './books.service';

@Module({
  imports: [SequelizeModule.forFeature([Book, Borrow]), CacheModule, UploadsModule],
  controllers: [BooksController],
  providers: [BooksService],
  exports: [BooksService, SequelizeModule],
})
export class BooksModule {}
