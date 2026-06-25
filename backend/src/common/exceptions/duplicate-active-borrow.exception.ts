import { BadRequestException } from '@nestjs/common';

export class DuplicateActiveBorrowException extends BadRequestException {
  constructor() {
    super('You already have an active borrow for this book');
  }
}
