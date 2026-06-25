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
var TelegramService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TelegramService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const sequelize_2 = require("sequelize");
const book_model_1 = require("../books/book.model");
const borrow_model_1 = require("../borrows/borrow.model");
const user_model_1 = require("../users/user.model");
const console_telegram_adapter_1 = require("./console-telegram.adapter");
const telegram_bot_api_adapter_1 = require("./telegram-bot-api.adapter");
let TelegramService = TelegramService_1 = class TelegramService {
    constructor(userModel, bookModel, borrowModel, consoleAdapter, botAdapter) {
        this.userModel = userModel;
        this.bookModel = bookModel;
        this.borrowModel = borrowModel;
        this.botAdapter = botAdapter;
        this.logger = new common_1.Logger(TelegramService_1.name);
        this.adapter = botAdapter.bot ? botAdapter : consoleAdapter;
        this.logger.log(`Telegram adapter: ${this.adapter.constructor.name}`);
    }
    onModuleInit() {
        if (!this.botAdapter.bot) {
            return;
        }
        this.botAdapter.bot.start(async (ctx) => {
            const payload = ctx.message.text.replace('/start', '').trim();
            const text = await this.handleStart(payload, String(ctx.chat.id));
            await ctx.reply(text);
        });
        this.botAdapter.bot.command('books', async (ctx) => {
            await ctx.reply(await this.handleBooks(String(ctx.chat.id)));
        });
        this.botAdapter.bot.command('mybooks', async (ctx) => {
            await ctx.reply(await this.handleMyBooks(String(ctx.chat.id)));
        });
        this.botAdapter.bot.launch();
    }
    async handleStart(commandPayload, chatId) {
        if (!commandPayload) {
            return 'Welcome to Smart Library. Link your account from the profile page with /start <code>.';
        }
        const user = await this.userModel.findOne({
            where: { telegramLinkCode: commandPayload },
        });
        if (!user || user.isDeleted) {
            return 'Invalid link code.';
        }
        await user.update({ telegramChatId: chatId });
        return `Telegram linked for ${user.fullName}.`;
    }
    async handleBooks(_chatId) {
        const books = await this.bookModel.findAll({
            where: { availableCopies: { [sequelize_2.Op.gt]: 0 } },
            order: [['title', 'ASC']],
            limit: 10,
        });
        if (!books.length) {
            return 'No books are currently available.';
        }
        return books
            .map((book) => `${book.title} by ${book.author} (${book.availableCopies} available)`)
            .join('\n');
    }
    async handleMyBooks(chatId) {
        const user = await this.userModel.findOne({ where: { telegramChatId: chatId } });
        if (!user) {
            return 'Your Telegram account is not linked. Open your web profile and use /start <code>.';
        }
        const borrows = await this.borrowModel.findAll({
            where: { userId: user.id, returnedAt: null },
            include: [book_model_1.Book],
            order: [['borrowedAt', 'DESC']],
        });
        if (!borrows.length) {
            return 'You have no active borrowed books.';
        }
        return borrows
            .map((borrow) => `${borrow.book.title} borrowed at ${borrow.borrowedAt.toDateString()}`)
            .join('\n');
    }
    async notifyBorrow(userId, book) {
        const user = await this.userModel.findByPk(userId);
        if (user?.telegramChatId) {
            await this.adapter.sendMessage(user.telegramChatId, `Borrowed: ${book.title}`);
        }
    }
    async notifyReturn(userId, book) {
        const user = await this.userModel.findByPk(userId);
        if (user?.telegramChatId) {
            await this.adapter.sendMessage(user.telegramChatId, `Returned: ${book.title}`);
        }
    }
};
exports.TelegramService = TelegramService;
exports.TelegramService = TelegramService = TelegramService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(user_model_1.User)),
    __param(1, (0, sequelize_1.InjectModel)(book_model_1.Book)),
    __param(2, (0, sequelize_1.InjectModel)(borrow_model_1.Borrow)),
    __metadata("design:paramtypes", [Object, Object, Object, console_telegram_adapter_1.ConsoleTelegramAdapter,
        telegram_bot_api_adapter_1.TelegramBotApiAdapter])
], TelegramService);
//# sourceMappingURL=telegram.service.js.map