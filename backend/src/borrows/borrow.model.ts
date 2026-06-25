import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Book } from '../books/book.model';
import { User } from '../users/user.model';

@Table({ tableName: 'borrows', timestamps: true })
export class Borrow extends Model<Borrow> {
  @ForeignKey(() => User)
  @Column({ type: DataType.INTEGER, allowNull: false })
  userId: number;

  @ForeignKey(() => Book)
  @Column({ type: DataType.INTEGER, allowNull: false })
  bookId: number;

  @Column({ type: DataType.DATE, allowNull: false })
  borrowedAt: Date;

  @Column({ type: DataType.DATE, allowNull: true })
  returnedAt: Date | null;

  @BelongsTo(() => User)
  user: User;

  @BelongsTo(() => Book)
  book: Book;
}
