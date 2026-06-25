"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BorrowsModule = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const book_model_1 = require("../books/book.model");
const books_module_1 = require("../books/books.module");
const mail_module_1 = require("../mail/mail.module");
const telegram_module_1 = require("../telegram/telegram.module");
const users_module_1 = require("../users/users.module");
const borrow_model_1 = require("./borrow.model");
const borrows_controller_1 = require("./borrows.controller");
const borrows_service_1 = require("./borrows.service");
let BorrowsModule = class BorrowsModule {
};
exports.BorrowsModule = BorrowsModule;
exports.BorrowsModule = BorrowsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            sequelize_1.SequelizeModule.forFeature([borrow_model_1.Borrow, book_model_1.Book]),
            users_module_1.UsersModule,
            books_module_1.BooksModule,
            mail_module_1.MailModule,
            (0, common_1.forwardRef)(() => telegram_module_1.TelegramModule),
        ],
        controllers: [borrows_controller_1.BorrowsController],
        providers: [borrows_service_1.BorrowsService],
        exports: [borrows_service_1.BorrowsService, sequelize_1.SequelizeModule],
    })
], BorrowsModule);
//# sourceMappingURL=borrows.module.js.map