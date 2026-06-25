import { OnApplicationBootstrap } from '@nestjs/common';
import { Book } from '../books/book.model';
import { User } from '../users/user.model';
export declare class DatabaseSeederService implements OnApplicationBootstrap {
    private readonly userModel;
    private readonly bookModel;
    private readonly logger;
    constructor(userModel: typeof User, bookModel: typeof Book);
    onApplicationBootstrap(): Promise<void>;
    private seedUsers;
    private seedBooks;
}
