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
exports.BooksService = void 0;
const common_1 = require("@nestjs/common");
const sequelize_1 = require("@nestjs/sequelize");
const sequelize_2 = require("sequelize");
const cache_service_1 = require("../cache/cache.service");
const book_has_active_borrows_exception_1 = require("../common/exceptions/book-has-active-borrows.exception");
const borrow_model_1 = require("../borrows/borrow.model");
const book_model_1 = require("./book.model");
let BooksService = class BooksService {
    constructor(bookModel, borrowModel, cacheService) {
        this.bookModel = bookModel;
        this.borrowModel = borrowModel;
        this.cacheService = cacheService;
        this.cacheTtlSeconds = 60;
    }
    async findAll(query) {
        const normalized = this.normalizeQuery(query);
        const cacheKey = this.cacheKey(normalized);
        const cached = await this.cacheService.get(cacheKey);
        if (cached) {
            return cached;
        }
        const where = normalized.search
            ? { title: { [sequelize_2.Op.iLike]: `%${normalized.search}%` } }
            : {};
        const { rows, count } = await this.bookModel.findAndCountAll({
            where,
            order: [[normalized.sortField, normalized.sortDirection]],
            limit: normalized.limit,
            offset: (normalized.page - 1) * normalized.limit,
        });
        const response = {
            items: rows,
            total: count,
            page: normalized.page,
            limit: normalized.limit,
            totalPages: Math.ceil(count / normalized.limit) || 1,
        };
        await this.cacheService.set(cacheKey, response, this.cacheTtlSeconds);
        return response;
    }
    async findOne(id) {
        const book = await this.bookModel.findByPk(id);
        if (!book) {
            throw new common_1.NotFoundException('Book not found');
        }
        return book;
    }
    async create(dto) {
        const book = await this.bookModel.create(dto);
        await this.invalidateBooksCache();
        return book;
    }
    async update(id, dto) {
        const book = await this.findOne(id);
        await book.update(dto);
        await this.invalidateBooksCache();
        return book;
    }
    async updateCover(id, coverImage) {
        const book = await this.findOne(id);
        await book.update({ coverImage });
        await this.invalidateBooksCache();
        return book;
    }
    async delete(id) {
        const book = await this.findOne(id);
        const activeBorrows = await this.borrowModel.count({
            where: { bookId: id, returnedAt: null },
        });
        if (activeBorrows > 0) {
            throw new book_has_active_borrows_exception_1.BookHasActiveBorrowsException();
        }
        await book.destroy();
        await this.invalidateBooksCache();
        return { deleted: true };
    }
    async invalidateBooksCache() {
        await this.cacheService.deleteByPattern('books:list:*');
    }
    normalizeQuery(query) {
        const page = Math.max(Number(query.page || 1), 1);
        const limit = Math.min(Math.max(Number(query.limit || 10), 1), 50);
        const search = query.search?.trim() || '';
        const [field = 'title', direction = 'asc'] = (query.sort || 'title:asc').split(':');
        const allowedSortFields = ['title', 'author', 'publishedYear', 'availableCopies'];
        const sortField = allowedSortFields.includes(field) ? field : 'title';
        const sortDirection = direction.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';
        if (Number.isNaN(page) || Number.isNaN(limit)) {
            throw new common_1.BadRequestException('Invalid pagination parameters');
        }
        return { page, limit, search, sortField, sortDirection };
    }
    cacheKey(query) {
        return [
            'books:list',
            `page=${query.page}`,
            `limit=${query.limit}`,
            `search=${query.search}`,
            `sort=${query.sortField}.${query.sortDirection.toLowerCase()}`,
        ].join(':');
    }
};
exports.BooksService = BooksService;
exports.BooksService = BooksService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, sequelize_1.InjectModel)(book_model_1.Book)),
    __param(1, (0, sequelize_1.InjectModel)(borrow_model_1.Borrow)),
    __metadata("design:paramtypes", [Object, Object, cache_service_1.CacheService])
], BooksService);
//# sourceMappingURL=books.service.js.map