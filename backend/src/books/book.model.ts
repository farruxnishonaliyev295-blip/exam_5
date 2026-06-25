import {
  Column,
  DataType,
  Default,
  HasMany,
  Model,
  Table,
  Unique,
} from 'sequelize-typescript';
import { Borrow } from '../borrows/borrow.model';

@Table({ tableName: 'books', timestamps: true })
export class Book extends Model<Book> {
  @Column({ type: DataType.STRING, allowNull: false })
  title: string;

  @Column({ type: DataType.STRING, allowNull: false })
  author: string;

  @Unique
  @Column({ type: DataType.STRING, allowNull: false })
  isbn: string;

  @Column({ type: DataType.INTEGER, allowNull: false })
  publishedYear: number;

  @Default(0)
  @Column({ type: DataType.INTEGER, allowNull: false })
  availableCopies: number;

  @Column({ type: DataType.STRING, allowNull: true })
  coverImage: string | null;

  @HasMany(() => Borrow)
  borrows: Borrow[];
}
