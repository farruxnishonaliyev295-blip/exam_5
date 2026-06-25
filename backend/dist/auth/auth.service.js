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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcrypt");
const crypto_1 = require("crypto");
const user_role_enum_1 = require("../common/enums/user-role.enum");
const user_blocked_exception_1 = require("../common/exceptions/user-blocked.exception");
const user_not_active_exception_1 = require("../common/exceptions/user-not-active.exception");
const mail_service_1 = require("../mail/mail.service");
const users_service_1 = require("../users/users.service");
let AuthService = class AuthService {
    constructor(usersService, jwtService, config, mailService) {
        this.usersService = usersService;
        this.jwtService = jwtService;
        this.config = config;
        this.mailService = mailService;
    }
    async register(dto) {
        const existing = await this.usersService.findByEmail(dto.email);
        if (existing) {
            throw new common_1.BadRequestException('Email is already registered');
        }
        const activationToken = (0, crypto_1.randomBytes)(32).toString('hex');
        const telegramLinkCode = (0, crypto_1.randomBytes)(4).toString('hex');
        const password = await bcrypt.hash(dto.password, 10);
        const user = await this.usersService.create({
            ...dto,
            password,
            activationToken,
            telegramLinkCode,
            role: user_role_enum_1.UserRole.MEMBER,
            isActive: false,
        });
        const frontendUrl = this.config.get('FRONTEND_URL', 'http://localhost:3000');
        const activationUrl = `${frontendUrl}/pages/activate?token=${activationToken}`;
        await this.mailService.sendActivationEmail(user, activationUrl);
        return {
            message: 'Registration successful. Please activate your account.',
            user: this.usersService.toPublicUser(user),
        };
    }
    async activate(token) {
        const user = await this.usersService.findByActivationToken(token);
        if (!user) {
            throw new common_1.BadRequestException('Invalid activation token');
        }
        await user.update({ isActive: true, activationToken: null });
        return { message: 'Account activated' };
    }
    async login(dto) {
        const user = await this.usersService.findByEmail(dto.email);
        if (!user || user.isDeleted) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        if (!user.isActive) {
            throw new user_not_active_exception_1.UserNotActiveException();
        }
        if (user.isBlocked) {
            throw new user_blocked_exception_1.UserBlockedException();
        }
        const passwordMatches = await bcrypt.compare(dto.password, user.password);
        if (!passwordMatches) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const accessToken = await this.jwtService.signAsync({
            sub: user.id,
            role: user.role,
        });
        return {
            accessToken,
            user: this.usersService.toPublicUser(user),
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        jwt_1.JwtService,
        config_1.ConfigService,
        mail_service_1.MailService])
], AuthService);
//# sourceMappingURL=auth.service.js.map