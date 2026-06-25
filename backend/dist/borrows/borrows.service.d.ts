import { Sequelize } from 'sequelize-typescript';
import { Book } from '../books/book.model';
import { BooksService } from '../books/books.service';
import { MailService } from '../mail/mail.service';
import { TelegramService } from '../telegram/telegram.service';
import { UsersService } from '../users/users.service';
import { Borrow } from './borrow.model';
import { BorrowsQueryDto } from './dto/borrows-query.dto';
export declare class BorrowsService {
    private readonly sequelize;
    private readonly borrowModel;
    private readonly bookModel;
    private readonly usersService;
    private readonly booksService;
    private readonly mailService;
    private readonly telegramService;
    constructor(sequelize: Sequelize, borrowModel: typeof Borrow, bookModel: typeof Book, usersService: UsersService, booksService: BooksService, mailService: MailService, telegramService: TelegramService);
    borrowBook(userId: number, bookId: number): Promise<Borrow>;
    returnBook(userId: number, borrowId: number): Promise<Borrow>;
    getMyBorrows(userId: number): Promise<Borrow[]>;
    getAllBorrows(query: BorrowsQueryDto): Promise<Borrow[]>;
    private findOneForUser;
    private ensureMemberCanBorrow;
}
