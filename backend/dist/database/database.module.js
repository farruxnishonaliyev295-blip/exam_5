"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const sequelize_1 = require("@nestjs/sequelize");
const book_model_1 = require("../books/book.model");
const borrow_model_1 = require("../borrows/borrow.model");
const user_model_1 = require("../users/user.model");
const database_seeder_service_1 = require("./database-seeder.service");
let DatabaseModule = class DatabaseModule {
};
exports.DatabaseModule = DatabaseModule;
exports.DatabaseModule = DatabaseModule = __decorate([
    (0, common_1.Module)({
        imports: [
            sequelize_1.SequelizeModule.forRootAsync({
                imports: [config_1.ConfigModule],
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    dialect: 'postgres',
                    host: config.get('DATABASE_HOST', 'localhost'),
                    port: Number(config.get('DATABASE_PORT', '5432')),
                    username: config.get('DATABASE_USER', 'library_user'),
                    password: config.get('DATABASE_PASSWORD', 'library_password'),
                    database: config.get('DATABASE_NAME', 'smart_library'),
                    models: [user_model_1.User, book_model_1.Book, borrow_model_1.Borrow],
                    autoLoadModels: true,
                    synchronize: true,
                    logging: false,
                }),
            }),
            sequelize_1.SequelizeModule.forFeature([user_model_1.User, book_model_1.Book]),
        ],
        providers: [database_seeder_service_1.DatabaseSeederService],
    })
], DatabaseModule);
//# sourceMappingURL=database.module.js.map