import { TelegramAdapter } from './telegram-adapter.interface';
export declare class ConsoleTelegramAdapter implements TelegramAdapter {
    private readonly logger;
    sendMessage(chatId: string, text: string): Promise<void>;
}
