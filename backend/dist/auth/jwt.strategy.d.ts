import { ConfigService } from '@nestjs/config';
import { Strategy } from 'passport-jwt';
import { UsersService } from '../users/users.service';
declare const JwtStrategy_base: new (...args: any[]) => Strategy;
export declare class JwtStrategy extends JwtStrategy_base {
    private readonly usersService;
    constructor(config: ConfigService, usersService: UsersService);
    validate(payload: {
        sub: number;
        role: string;
    }): Promise<{
        id: any;
        email: string;
        role: import("../common/enums/user-role.enum").UserRole;
    }>;
}
export {};
