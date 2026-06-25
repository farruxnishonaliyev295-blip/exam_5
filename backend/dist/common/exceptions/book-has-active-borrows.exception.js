"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookHasActiveBorrowsException = void 0;
const common_1 = require("@nestjs/common");
class BookHasActiveBorrowsException extends common_1.BadRequestException {
    constructor() {
        super('Book has active borrow records and cannot be deleted');
    }
}
exports.BookHasActiveBorrowsException = BookHasActiveBorrowsException;
//# sourceMappingURL=book-has-active-borrows.exception.js.map