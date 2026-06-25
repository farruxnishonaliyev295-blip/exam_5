import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Book } from '../books/book.model';
import { User } from '../users/user.model';
import { ConsoleMailAdapter } from './console-mail.adapter';
import { MailAdapter } from './mail-adapter.interface';
import { SmtpMailAdapter } from './smtp-mail.adapter';

@Injectable()
export class MailService implements MailAdapter {
  private readonly logger = new Logger(MailService.name);
  private readonly adapter: MailAdapter;

  constructor(
    config: ConfigService,
    consoleAdapter: ConsoleMailAdapter,
    smtpAdapter: SmtpMailAdapter,
  ) {
    this.adapter = config.get<string>('SMTP_HOST') ? smtpAdapter : consoleAdapter;
    this.logger.log(`Mail adapter: ${this.adapter.constructor.name}`);
  }

  sendActivationEmail(user: User, activationUrl: string): Promise<void> {
    return this.adapter.sendActivationEmail(user, activationUrl);
  }

  sendBorrowConfirmation(user: User, book: Book): Promise<void> {
    return this.adapter.sendBorrowConfirmation(user, book);
  }

  sendReturnConfirmation(user: User, book: Book): Promise<void> {
    return this.adapter.sendReturnConfirmation(user, book);
  }
}
