import { User } from '../users/user.model';
import { Book } from '../books/book.model';
export interface MailAdapter {
    sendActivationEmail(user: User, activationUrl: string): Promise<void>;
    sendBorrowConfirmation(user: User, book: Book): Promise<void>;
    sendReturnConfirmation(user: User, book: Book): Promise<void>;
}
