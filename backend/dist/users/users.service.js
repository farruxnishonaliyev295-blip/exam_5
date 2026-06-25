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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const sequelize_2 = require("sequelize");
const user_model_1 = require("./user.model");
let UsersService = class UsersService {
    constructor(userModel) {
        this.userModel = userModel;
    }
    async create(data) {
        return this.userModel.create(data);
    }
    async findByEmail(email) {
        return this.userModel.findOne({ where: { email } });
    }
    async findByActivationToken(token) {
        return this.userModel.findOne({ where: { activationToken: token } });
    }
    async findByTelegramLinkCode(code) {
        return this.userModel.findOne({ where: { telegramLinkCode: code } });
    }
    async findByTelegramChatId(chatId) {
        return this.userModel.findOne({ where: { telegramChatId: chatId } });
    }
    async findById(id) {
        const user = await this.userModel.findByPk(id);
        if (!user || user.isDeleted) {
            throw new common_1.NotFoundException('User not found');
        }
        return user;
    }
    async getProfile(userId) {
        return this.toPublicUser(await this.findById(userId));
    }
    async updateProfile(userId, dto) {
        const user = await this.findById(userId);
        await user.update(dto);
        return this.toPublicUser(user);
    }
    async findAllForAdmin(query) {
        const where = query.search
            ? {
                [sequelize_2.Op.or]: [
                    { fullName: { [sequelize_2.Op.iLike]: `%${query.search}%` } },
                    { email: { [sequelize_2.Op.iLike]: `%${query.search}%` } },
                ],
            }
            : {};
        const users = await this.userModel.findAll({
            where,
            order: [['createdAt', 'DESC']],
        });
        return users.map((user) => this.toPublicUser(user));
    }
    async blockUser(userId) {
        const user = await this.findById(userId);
        await user.update({ isBlocked: true });
        return this.toPublicUser(user);
    }
    async deleteUser(userId) {
        const user = await this.findById(userId);
        await user.update({ isDeleted: true, isActive: false });
        return this.toPublicUser(user);
    }
    async linkTelegram(userId, chatId) {
        const user = await this.findById(userId);
        await user.update({ telegramChatId: chatId });
        return this.toPublicUser(user);
    }
    toPublicUser(user) {
        const plain = user.get({ plain: true });
        delete plain.password;
        delete plain.activationToken;
        return plain;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(user_model_1.User)),
    __metadata("design:paramtypes", [Object])
], UsersService);
//# sourceMappingURL=users.service.js.map