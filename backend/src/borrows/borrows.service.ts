import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { Sequelize } from 'sequelize-typescript';
import { Book } from '../books/book.model';
import { BooksService } from '../books/books.service';
import { BookNotAvailableException } from '../common/exceptions/book-not-available.exception';
import { DuplicateActiveBorrowException } from '../common/exceptions/duplicate-active-borrow.exception';
import { UserBlockedException } from '../common/exceptions/user-blocked.exception';
import { UserNotActiveException } from '../common/exceptions/user-not-active.exception';
import { MailService } from '../mail/mail.service';
import { TelegramService } from '../telegram/telegram.service';
import { User } from '../users/user.model';
import { UsersService } from '../users/users.service';
import { Borrow } from './borrow.model';
import { BorrowsQueryDto } from './dto/borrows-query.dto';

@Injectable()
export class BorrowsService {
  constructor(
    private readonly sequelize: Sequelize,
    @InjectModel(Borrow) private readonly borrowModel: typeof Borrow,
    @InjectModel(Book) private readonly bookModel: typeof Book,
    private readonly usersService: UsersService,
    private readonly booksService: BooksService,
    private readonly mailService: MailService,
    private readonly telegramService: TelegramService,
  ) {}

  async borrowBook(userId: number, bookId: number): Promise<Borrow> {
    const user = await this.ensureMemberCanBorrow(userId);
    let borrowedBook: Book | null = null;

    const borrow = await this.sequelize.transaction(async (transaction) => {
      const book = await this.bookModel.findByPk(bookId, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      if (!book) {
        throw new NotFoundException('Book not found');
      }
      if (book.availableCopies <= 0) {
        throw new BookNotAvailableException();
      }

      const duplicate = await this.borrowModel.findOne({
        where: { userId, bookId, returnedAt: null },
        transaction,
      });
      if (duplicate) {
        throw new DuplicateActiveBorrowException();
      }

      await book.update(
        { availableCopies: book.availableCopies - 1 },
        { transaction },
      );
      borrowedBook = book;

      return this.borrowModel.create(
        { userId, bookId, borrowedAt: new Date(), returnedAt: null } as any,
        { transaction },
      );
    });

    await this.booksService.invalidateBooksCache();
    if (borrowedBook) {
      await this.mailService.sendBorrowConfirmation(user, borrowedBook);
      await this.telegramService.notifyBorrow(user.id, borrowedBook);
    }
    return this.findOneForUser(userId, borrow.id);
  }

  async returnBook(userId: number, borrowId: number): Promise<Borrow> {
    const user = await this.ensureMemberCanBorrow(userId);
    let returnedBook: Book | null = null;

    await this.sequelize.transaction(async (transaction) => {
      const borrow = await this.borrowModel.findOne({
        where: { id: borrowId, userId, returnedAt: null },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      if (!borrow) {
        throw new NotFoundException('Active borrow record not found');
      }

      const book = await this.bookModel.findByPk(borrow.bookId, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      });
      if (!book) {
        throw new NotFoundException('Book not found');
      }

      await borrow.update({ returnedAt: new Date() }, { transaction });
      await book.update(
        { availableCopies: book.availableCopies + 1 },
        { transaction },
      );
      returnedBook = book;
    });

    await this.booksService.invalidateBooksCache();
    if (returnedBook) {
      await this.mailService.sendReturnConfirmation(user, returnedBook);
      await this.telegramService.notifyReturn(user.id, returnedBook);
    }
    return this.findOneForUser(userId, borrowId);
  }

  async getMyBorrows(userId: number): Promise<Borrow[]> {
    return this.borrowModel.findAll({
      where: { userId },
      include: [Book],
      order: [['createdAt', 'DESC']],
    });
  }

  async getAllBorrows(query: BorrowsQueryDto): Promise<Borrow[]> {
    const where: Record<string, unknown> = {};
    if (query.userId) {
      where.userId = Number(query.userId);
    }
    if (query.bookId) {
      where.bookId = Number(query.bookId);
    }
    if (query.status === 'active') {
      where.returnedAt = null;
    }
    if (query.status === 'returned') {
      where.returnedAt = { [Op.ne]: null };
    }

    return this.borrowModel.findAll({
      where,
      include: [User, Book],
      order: [['createdAt', 'DESC']],
    });
  }

  private async findOneForUser(userId: number, borrowId: number) {
    const borrow = await this.borrowModel.findOne({
      where: { id: borrowId, userId },
      include: [Book],
    });
    if (!borrow) {
      throw new NotFoundException('Borrow record not found');
    }
    return borrow;
  }

  private async ensureMemberCanBorrow(userId: number): Promise<User> {
    const user = await this.usersService.findById(userId);
    if (!user.isActive) {
      throw new UserNotActiveException();
    }
    if (user.isBlocked) {
      throw new UserBlockedException();
    }
    return user;
  }
}
