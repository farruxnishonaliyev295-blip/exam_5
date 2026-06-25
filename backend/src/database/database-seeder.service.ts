import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import * as bcrypt from 'bcrypt';
import { Book } from '../books/book.model';
import { User } from '../users/user.model';
import { seedBooks, seedUsers } from './seed-data';

@Injectable()
export class DatabaseSeederService implements OnApplicationBootstrap {
  private readonly logger = new Logger(DatabaseSeederService.name);

  constructor(
    @InjectModel(User) private readonly userModel: typeof User,
    @InjectModel(Book) private readonly bookModel: typeof Book,
  ) {}

  async onApplicationBootstrap() {
    await this.seedUsers();
    await this.seedBooks();
  }

  private async seedUsers() {
    for (const seedUser of seedUsers) {
      const password = await bcrypt.hash(seedUser.password, 10);
      const [user, created] = await this.userModel.findOrCreate({
        where: { email: seedUser.email },
        defaults: {
          ...seedUser,
          password,
        } as any,
      });

      if (created) {
        this.logger.log(`Seeded ${user.role.toLowerCase()} user ${user.email}`);
      }
    }
  }

  private async seedBooks() {
    for (const book of seedBooks) {
      await this.bookModel.findOrCreate({
        where: { isbn: book.isbn },
        defaults: book as any,
      });
    }
  }
}
