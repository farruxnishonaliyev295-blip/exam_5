import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { Book } from '../books/book.model';
import { Borrow } from '../borrows/borrow.model';
import { User } from '../users/user.model';
import { DatabaseSeederService } from './database-seeder.service';

@Module({
  imports: [
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        dialect: 'postgres',
        host: config.get<string>('DATABASE_HOST', 'localhost'),
        port: Number(config.get<string>('DATABASE_PORT', '5432')),
        username: config.get<string>('DATABASE_USER', 'library_user'),
        password: config.get<string>('DATABASE_PASSWORD', 'library_password'),
        database: config.get<string>('DATABASE_NAME', 'smart_library'),
        models: [User, Book, Borrow],
        autoLoadModels: true,
        synchronize: true,
        logging: false,
      }),
    }),
    SequelizeModule.forFeature([User, Book]),
  ],
  providers: [DatabaseSeederService],
})
export class DatabaseModule {}
