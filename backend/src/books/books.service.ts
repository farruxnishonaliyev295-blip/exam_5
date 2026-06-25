import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Op } from 'sequelize';
import { CacheService } from '../cache/cache.service';
import { BookHasActiveBorrowsException } from '../common/exceptions/book-has-active-borrows.exception';
import { PaginatedResponse } from '../common/types/api-response.type';
import { Borrow } from '../borrows/borrow.model';
import { Book } from './book.model';
import { BooksQueryDto } from './dto/books-query.dto';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  private readonly cacheTtlSeconds = 60;

  constructor(
    @InjectModel(Book) private readonly bookModel: typeof Book,
    @InjectModel(Borrow) private readonly borrowModel: typeof Borrow,
    private readonly cacheService: CacheService,
  ) {}

  async findAll(query: BooksQueryDto): Promise<PaginatedResponse<Book>> {
    const normalized = this.normalizeQuery(query);
    const cacheKey = this.cacheKey(normalized);
    const cached = await this.cacheService.get<PaginatedResponse<Book>>(cacheKey);
    if (cached) {
      return cached;
    }

    const where = normalized.search
      ? { title: { [Op.iLike]: `%${normalized.search}%` } }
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

  async findOne(id: number): Promise<Book> {
    const book = await this.bookModel.findByPk(id);
    if (!book) {
      throw new NotFoundException('Book not found');
    }
    return book;
  }

  async create(dto: CreateBookDto): Promise<Book> {
    const book = await this.bookModel.create(dto as any);
    await this.invalidateBooksCache();
    return book;
  }

  async update(id: number, dto: UpdateBookDto): Promise<Book> {
    const book = await this.findOne(id);
    await book.update(dto);
    await this.invalidateBooksCache();
    return book;
  }

  async updateCover(id: number, coverImage: string): Promise<Book> {
    const book = await this.findOne(id);
    await book.update({ coverImage });
    await this.invalidateBooksCache();
    return book;
  }

  async delete(id: number): Promise<{ deleted: true }> {
    const book = await this.findOne(id);
    const activeBorrows = await this.borrowModel.count({
      where: { bookId: id, returnedAt: null },
    });
    if (activeBorrows > 0) {
      throw new BookHasActiveBorrowsException();
    }

    await book.destroy();
    await this.invalidateBooksCache();
    return { deleted: true };
  }

  async invalidateBooksCache(): Promise<void> {
    await this.cacheService.deleteByPattern('books:list:*');
  }

  private normalizeQuery(query: BooksQueryDto) {
    const page = Math.max(Number(query.page || 1), 1);
    const limit = Math.min(Math.max(Number(query.limit || 10), 1), 50);
    const search = query.search?.trim() || '';
    const [field = 'title', direction = 'asc'] = (query.sort || 'title:asc').split(':');
    const allowedSortFields = ['title', 'author', 'publishedYear', 'availableCopies'];
    const sortField = allowedSortFields.includes(field) ? field : 'title';
    const sortDirection = direction.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    if (Number.isNaN(page) || Number.isNaN(limit)) {
      throw new BadRequestException('Invalid pagination parameters');
    }

    return { page, limit, search, sortField, sortDirection };
  }

  private cacheKey(query: ReturnType<BooksService['normalizeQuery']>): string {
    return [
      'books:list',
      `page=${query.page}`,
      `limit=${query.limit}`,
      `search=${query.search}`,
      `sort=${query.sortField}.${query.sortDirection.toLowerCase()}`,
    ].join(':');
  }
}
