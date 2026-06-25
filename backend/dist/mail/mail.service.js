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
var MailService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const console_mail_adapter_1 = require("./console-mail.adapter");
const smtp_mail_adapter_1 = require("./smtp-mail.adapter");
let MailService = MailService_1 = class MailService {
    constructor(config, consoleAdapter, smtpAdapter) {
        this.logger = new common_1.Logger(MailService_1.name);
        this.adapter = config.get('SMTP_HOST') ? smtpAdapter : consoleAdapter;
        this.logger.log(`Mail adapter: ${this.adapter.constructor.name}`);
    }
    sendActivationEmail(user, activationUrl) {
        return this.adapter.sendActivationEmail(user, activationUrl);
    }
    sendBorrowConfirmation(user, book) {
        return this.adapter.sendBorrowConfirmation(user, book);
    }
    sendReturnConfirmation(user, book) {
        return this.adapter.sendReturnConfirmation(user, book);
    }
};
exports.MailService = MailService;
exports.MailService = MailService = MailService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        console_mail_adapter_1.ConsoleMailAdapter,
        smtp_mail_adapter_1.SmtpMailAdapter])
], MailService);
//# sourceMappingURL=mail.service.js.map