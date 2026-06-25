"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const serve_static_1 = require("@nestjs/serve-static");
const path_1 = require("path");
const auth_module_1 = require("./auth/auth.module");
const books_module_1 = require("./books/books.module");
const borrows_module_1 = require("./borrows/borrows.module");
const cache_module_1 = require("./cache/cache.module");
const database_module_1 = require("./database/database.module");
const mail_module_1 = require("./mail/mail.module");
const telegram_module_1 = require("./telegram/telegram.module");
const users_module_1 = require("./users/users.module");
const uploads_module_1 = require("./uploads/uploads.module");
const request_logger_middleware_1 = require("./common/middleware/request-logger.middleware");
const web_module_1 = require("./web/web.module");
let AppModule = class AppModule {
    configure(consumer) {
        consumer.apply(request_logger_middleware_1.RequestLoggerMiddleware).forRoutes('*');
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            serve_static_1.ServeStaticModule.forRoot({
                rootPath: (0, path_1.join)(process.cwd(), 'uploads'),
                serveRoot: '/uploads',
            }),
            database_module_1.DatabaseModule,
            cache_module_1.CacheModule,
            mail_module_1.MailModule,
            uploads_module_1.UploadsModule,
            users_module_1.UsersModule,
            auth_module_1.AuthModule,
            books_module_1.BooksModule,
            borrows_module_1.BorrowsModule,
            telegram_module_1.TelegramModule,
            web_module_1.WebModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map