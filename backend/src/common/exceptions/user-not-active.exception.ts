import { ForbiddenException } from '@nestjs/common';

export class UserNotActiveException extends ForbiddenException {
  constructor() {
    super('User account is not active');
  }
}
