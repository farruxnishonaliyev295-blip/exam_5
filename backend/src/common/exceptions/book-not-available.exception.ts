import { BadRequestException } from '@nestjs/common';

export class BookNotAvailableException extends BadRequestException {
  constructor() {
    super('Book is not available');
  }
}
