import { OnModuleInit } from '@nestjs/common';
import { Book } from '../books/book.model';
import { Borrow } from '../borrows/borrow.model';
import { User } from '../users/user.model';
import { ConsoleTelegramAdapter } from './console-telegram.adapter';
import { TelegramBotApiAdapter } from './telegram-bot-api.adapter';
export declare class TelegramService implements OnModuleInit {
    private readonly userModel;
    private readonly bookModel;
    private readonly borrowModel;
    private readonly botAdapter;
    private readonly logger;
    private readonly adapter;
    constructor(userModel: typeof User, bookModel: typeof Book, borrowModel: typeof Borrow, consoleAdapter: ConsoleTelegramAdapter, botAdapter: TelegramBotApiAdapter);
    onModuleInit(): void;
    handleStart(commandPayload: string, chatId: string): Promise<string>;
    handleBooks(_chatId: string): Promise<string>;
    handleMyBooks(chatId: string): Promise<string>;
    notifyBorrow(userId: number, book: Book): Promise<void>;
    notifyReturn(userId: number, book: Book): Promise<void>;
}
