"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserNotActiveException = void 0;
const common_1 = require("@nestjs/common");
class UserNotActiveException extends common_1.ForbiddenException {
    constructor() {
        super('User account is not active');
    }
}
exports.UserNotActiveException = UserNotActiveException;
//# sourceMappingURL=user-not-active.exception.js.map