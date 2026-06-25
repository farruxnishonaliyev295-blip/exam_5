import { User } from './user.model';
import { UpdateProfileDto } from './dto/update-profile.dto';
export type PublicUser = Omit<User['dataValues'], 'password' | 'activationToken'>;
export declare class UsersService {
    private readonly userModel;
    constructor(userModel: typeof User);
    create(data: Partial<User>): Promise<User>;
    findByEmail(email: string): Promise<User | null>;
    findByActivationToken(token: string): Promise<User | null>;
    findByTelegramLinkCode(code: string): Promise<User | null>;
    findByTelegramChatId(chatId: string): Promise<User | null>;
    findById(id: number): Promise<User>;
    getProfile(userId: number): Promise<Record<string, unknown>>;
    updateProfile(userId: number, dto: UpdateProfileDto): Promise<Record<string, unknown>>;
    findAllForAdmin(query: {
        search?: string;
    }): Promise<Record<string, unknown>[]>;
    blockUser(userId: number): Promise<Record<string, unknown>>;
    deleteUser(userId: number): Promise<Record<string, unknown>>;
    linkTelegram(userId: number, chatId: string): Promise<Record<string, unknown>>;
    toPublicUser(user: User): Record<string, unknown>;
}
