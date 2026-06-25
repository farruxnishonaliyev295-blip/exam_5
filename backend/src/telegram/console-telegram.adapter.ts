import { Injectable, Logger } from '@nestjs/common';
import { TelegramAdapter } from './telegram-adapter.interface';

@Injectable()
export class ConsoleTelegramAdapter implements TelegramAdapter {
  private readonly logger = new Logger(ConsoleTelegramAdapter.name);

  async sendMessage(chatId: string, text: string): Promise<void> {
    this.logger.log(`Telegram message to ${chatId}: ${text}`);
  }
}
