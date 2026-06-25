import { BadRequestException } from '@nestjs/common';

export class BookHasActiveBorrowsException extends BadRequestException {
  constructor() {
    super('Book has active borrow records and cannot be deleted');
  }
}
