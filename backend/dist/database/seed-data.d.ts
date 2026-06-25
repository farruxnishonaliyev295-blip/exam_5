import { UserRole } from '../common/enums/user-role.enum';
export declare const seedUsers: {
    fullName: string;
    email: string;
    password: string;
    role: UserRole;
    isActive: boolean;
    isBlocked: boolean;
    isDeleted: boolean;
    telegramLinkCode: string;
}[];
export declare const seedBooks: {
    title: string;
    author: string;
    isbn: string;
    publishedYear: number;
    availableCopies: number;
}[];
