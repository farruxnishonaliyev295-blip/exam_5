import { ConfigService } from '@nestjs/config';
import { Book } from '../books/book.model';
import { User } from '../users/user.model';
import { ConsoleMailAdapter } from './console-mail.adapter';
import { MailAdapter } from './mail-adapter.interface';
import { SmtpMailAdapter } from './smtp-mail.adapter';
export declare class MailService implements MailAdapter {
    private readonly logger;
    private readonly adapter;
    constructor(config: ConfigService, consoleAdapter: ConsoleMailAdapter, smtpAdapter: SmtpMailAdapter);
    sendActivationEmail(user: User, activationUrl: string): Promise<void>;
    sendBorrowConfirmation(user: User, book: Book): Promise<void>;
    sendReturnConfirmation(user: User, book: Book): Promise<void>;
}
