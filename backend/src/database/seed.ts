import * as bcrypt from 'bcrypt';
import { config } from 'dotenv';
import { Sequelize } from 'sequelize-typescript';
import { Book } from '../books/book.model';
import { Borrow } from '../borrows/borrow.model';
import { User } from '../users/user.model';
import { seedBooks, seedUsers } from './seed-data';

config();

async function seed() {
  const sequelize = new Sequelize({
    dialect: 'postgres',
    host: process.env.DATABASE_HOST || 'localhost',
    port: Number(process.env.DATABASE_PORT || 5432),
    username: process.env.DATABASE_USER || 'library_user',
    password: process.env.DATABASE_PASSWORD || 'library_password',
    database: process.env.DATABASE_NAME || 'smart_library',
    models: [User, Book, Borrow],
    logging: false,
  });

  await sequelize.sync();

  for (const seedUser of seedUsers) {
    const password = await bcrypt.hash(seedUser.password, 10);
    await User.findOrCreate({
      where: { email: seedUser.email },
      defaults: {
        ...seedUser,
        password,
      } as any,
    });
  }

  for (const book of seedBooks) {
    await Book.findOrCreate({ where: { isbn: book.isbn }, defaults: book as any });
  }

  await sequelize.close();
}

seed()
  .then(() => {
    console.log('Seed completed');
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
