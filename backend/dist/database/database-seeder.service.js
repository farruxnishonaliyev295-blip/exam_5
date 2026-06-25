"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var DatabaseSeederService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatabaseSeederService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const bcrypt = require("bcrypt");
const book_model_1 = require("../books/book.model");
const user_model_1 = require("../users/user.model");
const seed_data_1 = require("./seed-data");
let DatabaseSeederService = DatabaseSeederService_1 = class DatabaseSeederService {
    constructor(userModel, bookModel) {
        this.userModel = userModel;
        this.bookModel = bookModel;
        this.logger = new common_1.Logger(DatabaseSeederService_1.name);
    }
    async onApplicationBootstrap() {
        await this.seedUsers();
        await this.seedBooks();
    }
    async seedUsers() {
        for (const seedUser of seed_data_1.seedUsers) {
            const password = await bcrypt.hash(seedUser.password, 10);
            const [user, created] = await this.userModel.findOrCreate({
                where: { email: seedUser.email },
                defaults: {
                    ...seedUser,
                    password,
                },
            });
            if (created) {
                this.logger.log(`Seeded ${user.role.toLowerCase()} user ${user.email}`);
            }
        }
    }
    async seedBooks() {
        for (const book of seed_data_1.seedBooks) {
            await this.bookModel.findOrCreate({
                where: { isbn: book.isbn },
                defaults: book,
            });
        }
    }
};
exports.DatabaseSeederService = DatabaseSeederService;
exports.DatabaseSeederService = DatabaseSeederService = DatabaseSeederService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(user_model_1.User)),
    __param(1, (0, sequelize_1.InjectModel)(book_model_1.Book)),
    __metadata("design:paramtypes", [Object, Object])
], DatabaseSeederService);
//# sourceMappingURL=database-seeder.service.js.map