"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BorrowsService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const sequelize_2 = require("sequelize");
const sequelize_typescript_1 = require("sequelize-typescript");
const book_model_1 = require("../books/book.model");
const books_service_1 = require("../books/books.service");
const book_not_available_exception_1 = require("../common/exceptions/book-not-available.exception");
const duplicate_active_borrow_exception_1 = require("../common/exceptions/duplicate-active-borrow.exception");
const user_blocked_exception_1 = require("../common/exceptions/user-blocked.exception");
const user_not_active_exception_1 = require("../common/exceptions/user-not-active.exception");
const mail_service_1 = require("../mail/mail.service");
const telegram_service_1 = require("../telegram/telegram.service");
const user_model_1 = require("../users/user.model");
const users_service_1 = require("../users/users.service");
const borrow_model_1 = require("./borrow.model");
let BorrowsService = class BorrowsService {
    constructor(sequelize, borrowModel, bookModel, usersService, booksService, mailService, telegramService) {
        this.sequelize = sequelize;
        this.borrowModel = borrowModel;
        this.bookModel = bookModel;
        this.usersService = usersService;
        this.booksService = booksService;
        this.mailService = mailService;
        this.telegramService = telegramService;
    }
    async borrowBook(userId, bookId) {
        const user = await this.ensureMemberCanBorrow(userId);
        let borrowedBook = null;
        const borrow = await this.sequelize.transaction(async (transaction) => {
            const book = await this.bookModel.findByPk(bookId, {
                transaction,
                lock: transaction.LOCK.UPDATE,
            });
            if (!book) {
                throw new common_1.NotFoundException('Book not found');
            }
            if (book.availableCopies <= 0) {
                throw new book_not_available_exception_1.BookNotAvailableException();
            }
            const duplicate = await this.borrowModel.findOne({
                where: { userId, bookId, returnedAt: null },
                transaction,
            });
            if (duplicate) {
                throw new duplicate_active_borrow_exception_1.DuplicateActiveBorrowException();
            }
            await book.update({ availableCopies: book.availableCopies - 1 }, { transaction });
            borrowedBook = book;
            return this.borrowModel.create({ userId, bookId, borrowedAt: new Date(), returnedAt: null }, { transaction });
        });
        await this.booksService.invalidateBooksCache();
        if (borrowedBook) {
            await this.mailService.sendBorrowConfirmation(user, borrowedBook);
            await this.telegramService.notifyBorrow(user.id, borrowedBook);
        }
        return this.findOneForUser(userId, borrow.id);
    }
    async returnBook(userId, borrowId) {
        const user = await this.ensureMemberCanBorrow(userId);
        let returnedBook = null;
        await this.sequelize.transaction(async (transaction) => {
            const borrow = await this.borrowModel.findOne({
                where: { id: borrowId, userId, returnedAt: null },
                transaction,
                lock: transaction.LOCK.UPDATE,
            });
            if (!borrow) {
                throw new common_1.NotFoundException('Active borrow record not found');
            }
            const book = await this.bookModel.findByPk(borrow.bookId, {
                transaction,
                lock: transaction.LOCK.UPDATE,
            });
            if (!book) {
                throw new common_1.NotFoundException('Book not found');
            }
            await borrow.update({ returnedAt: new Date() }, { transaction });
            await book.update({ availableCopies: book.availableCopies + 1 }, { transaction });
            returnedBook = book;
        });
        await this.booksService.invalidateBooksCache();
        if (returnedBook) {
            await this.mailService.sendReturnConfirmation(user, returnedBook);
            await this.telegramService.notifyReturn(user.id, returnedBook);
        }
        return this.findOneForUser(userId, borrowId);
    }
    async getMyBorrows(userId) {
        return this.borrowModel.findAll({
            where: { userId },
            include: [book_model_1.Book],
            order: [['createdAt', 'DESC']],
        });
    }
    async getAllBorrows(query) {
        const where = {};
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
            where.returnedAt = { [sequelize_2.Op.ne]: null };
        }
        return this.borrowModel.findAll({
            where,
            include: [user_model_1.User, book_model_1.Book],
            order: [['createdAt', 'DESC']],
        });
    }
    async findOneForUser(userId, borrowId) {
        const borrow = await this.borrowModel.findOne({
            where: { id: borrowId, userId },
            include: [book_model_1.Book],
        });
        if (!borrow) {
            throw new common_1.NotFoundException('Borrow record not found');
        }
        return borrow;
    }
    async ensureMemberCanBorrow(userId) {
        const user = await this.usersService.findById(userId);
        if (!user.isActive) {
            throw new user_not_active_exception_1.UserNotActiveException();
        }
        if (user.isBlocked) {
            throw new user_blocked_exception_1.UserBlockedException();
        }
        return user;
    }
};
exports.BorrowsService = BorrowsService;
exports.BorrowsService = BorrowsService = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, sequelize_1.InjectModel)(borrow_model_1.Borrow)),
    __param(2, (0, sequelize_1.InjectModel)(book_model_1.Book)),
    __metadata("design:paramtypes", [sequelize_typescript_1.Sequelize, Object, Object, users_service_1.UsersService,
        books_service_1.BooksService,
        mail_service_1.MailService,
        telegram_service_1.TelegramService])
], BorrowsService);
//# sourceMappingURL=borrows.service.js.map