import { UpdateProfileDto } from './dto/update-profile.dto';
import { UsersQueryDto } from './dto/users-query.dto';
import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getProfile(user: {
        id: number;
    }): Promise<Record<string, unknown>>;
    updateProfile(user: {
        id: number;
    }, dto: UpdateProfileDto): Promise<Record<string, unknown>>;
    findAll(query: UsersQueryDto): Promise<Record<string, unknown>[]>;
    findOne(id: string): Promise<Record<string, unknown>>;
    block(id: string): Promise<Record<string, unknown>>;
    remove(id: string): Promise<Record<string, unknown>>;
}
