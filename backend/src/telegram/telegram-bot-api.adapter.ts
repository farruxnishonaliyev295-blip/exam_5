import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Telegraf } from 'telegraf';
import { TelegramAdapter } from './telegram-adapter.interface';

@Injectable()
export class TelegramBotApiAdapter implements TelegramAdapter {
  readonly bot: Telegraf | null;

  constructor(config: ConfigService) {
    const token = config.get<string>('TELEGRAM_BOT_TOKEN');
    this.bot = token ? new Telegraf(token) : null;
  }

  async sendMessage(chatId: string, text: string): Promise<void> {
    if (!this.bot) {
      return;
    }
    await this.bot.telegram.sendMessage(chatId, text);
  }
}
