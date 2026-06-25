import { ForbiddenException } from '@nestjs/common';
export declare class UserNotActiveException extends ForbiddenException {
    constructor();
}
