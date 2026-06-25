"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BooksModule = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const borrow_model_1 = require("../borrows/borrow.model");
const cache_module_1 = require("../cache/cache.module");
const uploads_module_1 = require("../uploads/uploads.module");
const book_model_1 = require("./book.model");
const books_controller_1 = require("./books.controller");
const books_service_1 = require("./books.service");
let BooksModule = class BooksModule {
};
exports.BooksModule = BooksModule;
exports.BooksModule = BooksModule = __decorate([
    (0, common_1.Module)({
        imports: [sequelize_1.SequelizeModule.forFeature([book_model_1.Book, borrow_model_1.Borrow]), cache_module_1.CacheModule, uploads_module_1.UploadsModule],
        controllers: [books_controller_1.BooksController],
        providers: [books_service_1.BooksService],
        exports: [books_service_1.BooksService, sequelize_1.SequelizeModule],
    })
], BooksModule);
//# sourceMappingURL=books.module.js.map