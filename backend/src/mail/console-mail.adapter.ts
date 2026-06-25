import { Injectable, Logger } from '@nestjs/common';
import { Book } from '../books/book.model';
import { User } from '../users/user.model';
import { MailAdapter } from './mail-adapter.interface';

@Injectable()
export class ConsoleMailAdapter implements MailAdapter {
  private readonly logger = new Logger(ConsoleMailAdapter.name);

  async sendActivationEmail(user: User, activationUrl: string): Promise<void> {
    this.logger.log(
      `Activation email for ${user.email}: Welcome to Smart Library. Activate: ${activationUrl}`,
    );
  }

  async sendBorrowConfirmation(user: User, book: Book): Promise<void> {
    this.logger.log(`Borrow email for ${user.email}: ${book.title}`);
  }

  async sendReturnConfirmation(user: User, book: Book): Promise<void> {
    this.logger.log(`Return email for ${user.email}: ${book.title}`);
  }
}
