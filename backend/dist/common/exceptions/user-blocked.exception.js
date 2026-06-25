"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserBlockedException = void 0;
const common_1 = require("@nestjs/common");
class UserBlockedException extends common_1.ForbiddenException {
    constructor() {
        super('User account is blocked');
    }
}
exports.UserBlockedException = UserBlockedException;
//# sourceMappingURL=user-blocked.exception.js.map