import { ConfigService } from '@nestjs/config';
import { Book } from '../books/book.model';
import { User } from '../users/user.model';
import { MailAdapter } from './mail-adapter.interface';
export declare class SmtpMailAdapter implements MailAdapter {
    private readonly transporter;
    private readonly from;
    constructor(config: ConfigService);
    sendActivationEmail(user: User, activationUrl: string): Promise<void>;
    sendBorrowConfirmation(user: User, book: Book): Promise<void>;
    sendReturnConfirmation(user: User, book: Book): Promise<void>;
}
