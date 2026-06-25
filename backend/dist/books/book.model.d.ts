import { Model } from 'sequelize-typescript';
import { Borrow } from '../borrows/borrow.model';
export declare class Book extends Model<Book> {
    title: string;
    author: string;
    isbn: string;
    publishedYear: number;
    availableCopies: number;
    coverImage: string | null;
    borrows: Borrow[];
}
