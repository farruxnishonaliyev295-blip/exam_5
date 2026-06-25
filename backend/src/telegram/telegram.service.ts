import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { Book } from '../books/book.model';
import { Borrow } from '../borrows/borrow.model';
import { User } from '../users/user.model';
import { ConsoleTelegramAdapter } from './console-telegram.adapter';
import { TelegramAdapter } from './telegram-adapter.interface';
import { TelegramBotApiAdapter } from './telegram-bot-api.adapter';

@Injectable()
export class TelegramService implements OnModuleInit {
  private readonly logger = new Logger(TelegramService.name);
  private readonly adapter: TelegramAdapter;

  constructor(
    @InjectModel(User) private readonly userModel: typeof User,
    @InjectModel(Book) private readonly bookModel: typeof Book,
    @InjectModel(Borrow) private readonly borrowModel: typeof Borrow,
    consoleAdapter: ConsoleTelegramAdapter,
    private readonly botAdapter: TelegramBotApiAdapter,
  ) {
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

  async handleStart(commandPayload: string, chatId: string): Promise<string> {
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

  async handleBooks(_chatId: string): Promise<string> {
    const books = await this.bookModel.findAll({
      where: { availableCopies: { [Op.gt]: 0 } },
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

  async handleMyBooks(chatId: string): Promise<string> {
    const user = await this.userModel.findOne({ where: { telegramChatId: chatId } });
    if (!user) {
      return 'Your Telegram account is not linked. Open your web profile and use /start <code>.';
    }

    const borrows = await this.borrowModel.findAll({
      where: { userId: user.id, returnedAt: null },
      include: [Book],
      order: [['borrowedAt', 'DESC']],
    });
    if (!borrows.length) {
      return 'You have no active borrowed books.';
    }
    return borrows
      .map((borrow) => `${borrow.book.title} borrowed at ${borrow.borrowedAt.toDateString()}`)
      .join('\n');
  }

  async notifyBorrow(userId: number, book: Book): Promise<void> {
    const user = await this.userModel.findByPk(userId);
    if (user?.telegramChatId) {
      await this.adapter.sendMessage(user.telegramChatId, `Borrowed: ${book.title}`);
    }
  }

  async notifyReturn(userId: number, book: Book): Promise<void> {
    const user = await this.userModel.findByPk(userId);
    if (user?.telegramChatId) {
      await this.adapter.sendMessage(user.telegramChatId, `Returned: ${book.title}`);
    }
  }
}
