import { Model } from 'sequelize-typescript';
import { Borrow } from '../borrows/borrow.model';
import { UserRole } from '../common/enums/user-role.enum';
export declare class User extends Model<User> {
    fullName: string;
    email: string;
    password: string;
    role: UserRole;
    isActive: boolean;
    isBlocked: boolean;
    isDeleted: boolean;
    activationToken: string | null;
    telegramLinkCode: string | null;
    telegramChatId: string | null;
    borrows: Borrow[];
}
