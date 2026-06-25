export interface TelegramAdapter {
    sendMessage(chatId: string, text: string): Promise<void>;
}
