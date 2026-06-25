"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookNotAvailableException = void 0;
const common_1 = require("@nestjs/common");
class BookNotAvailableException extends common_1.BadRequestException {
    constructor() {
        super('Book is not available');
    }
}
exports.BookNotAvailableException = BookNotAvailableException;
//# sourceMappingURL=book-not-available.exception.js.map