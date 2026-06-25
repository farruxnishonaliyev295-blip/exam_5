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
import { UserRole } from '../common/enums/user-role.enum';

@Table({ tableName: 'users', timestamps: true })
export class User extends Model<User> {
  @Column({ type: DataType.STRING, allowNull: false })
  fullName: string;

  @Unique
  @Column({ type: DataType.STRING, allowNull: false })
  email: string;

  @Column({ type: DataType.STRING, allowNull: false })
  password: string;

  @Default(UserRole.MEMBER)
  @Column({ type: DataType.ENUM(...Object.values(UserRole)), allowNull: false })
  role: UserRole;

  @Default(false)
  @Column({ type: DataType.BOOLEAN, allowNull: false })
  isActive: boolean;

  @Default(false)
  @Column({ type: DataType.BOOLEAN, allowNull: false })
  isBlocked: boolean;

  @Default(false)
  @Column({ type: DataType.BOOLEAN, allowNull: false })
  isDeleted: boolean;

  @Column({ type: DataType.STRING, allowNull: true })
  activationToken: string | null;

  @Column({ type: DataType.STRING, allowNull: true })
  telegramLinkCode: string | null;

  @Column({ type: DataType.STRING, allowNull: true })
  telegramChatId: string | null;

  @HasMany(() => Borrow)
  borrows: Borrow[];
}
