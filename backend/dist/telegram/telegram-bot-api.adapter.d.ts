import { ConfigService } from '@nestjs/config';
import { Telegraf } from 'telegraf';
import { TelegramAdapter } from './telegram-adapter.interface';
export declare class TelegramBotApiAdapter implements TelegramAdapter {
    readonly bot: Telegraf | null;
    constructor(config: ConfigService);
    sendMessage(chatId: string, text: string): Promise<void>;
}
