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
exports.SmtpMailAdapter = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const nodemailer = require("nodemailer");
let SmtpMailAdapter = class SmtpMailAdapter {
    constructor(config) {
        this.from = config.get('SMTP_FROM', 'library@example.com');
        this.transporter = nodemailer.createTransport({
            host: config.get('SMTP_HOST'),
            port: Number(config.get('SMTP_PORT', '587')),
            auth: {
                user: config.get('SMTP_USER'),
                pass: config.get('SMTP_PASS'),
            },
        });
    }
    async sendActivationEmail(user, activationUrl) {
        await this.transporter.sendMail({
            from: this.from,
            to: user.email,
            subject: 'Welcome to Smart Library',
            text: `Welcome to Smart Library. Please activate your account: ${activationUrl}`,
        });
    }
    async sendBorrowConfirmation(user, book) {
        await this.transporter.sendMail({
            from: this.from,
            to: user.email,
            subject: 'Book borrowed',
            text: `You borrowed "${book.title}".`,
        });
    }
    async sendReturnConfirmation(user, book) {
        await this.transporter.sendMail({
            from: this.from,
            to: user.email,
            subject: 'Book returned',
            text: `You returned "${book.title}".`,
        });
    }
};
exports.SmtpMailAdapter = SmtpMailAdapter;
exports.SmtpMailAdapter = SmtpMailAdapter = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], SmtpMailAdapter);
//# sourceMappingURL=smtp-mail.adapter.js.map