import { Model } from 'sequelize-typescript';
import { Book } from '../books/book.model';
import { User } from '../users/user.model';
export declare class Borrow extends Model<Borrow> {
    userId: number;
    bookId: number;
    borrowedAt: Date;
    returnedAt: Date | null;
    user: User;
    book: Book;
}
