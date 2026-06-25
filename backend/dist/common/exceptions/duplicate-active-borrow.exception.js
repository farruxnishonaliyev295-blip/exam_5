"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DuplicateActiveBorrowException = void 0;
const common_1 = require("@nestjs/common");
class DuplicateActiveBorrowException extends common_1.BadRequestException {
    constructor() {
        super('You already have an active borrow for this book');
    }
}
exports.DuplicateActiveBorrowException = DuplicateActiveBorrowException;
//# sourceMappingURL=duplicate-active-borrow.exception.js.map