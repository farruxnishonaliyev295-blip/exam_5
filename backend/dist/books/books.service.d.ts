import { CacheService } from '../cache/cache.service';
import { PaginatedResponse } from '../common/types/api-response.type';
import { Borrow } from '../borrows/borrow.model';
import { Book } from './book.model';
import { BooksQueryDto } from './dto/books-query.dto';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
export declare class BooksService {
    private readonly bookModel;
    private readonly borrowModel;
    private readonly cacheService;
    private readonly cacheTtlSeconds;
    constructor(bookModel: typeof Book, borrowModel: typeof Borrow, cacheService: CacheService);
    findAll(query: BooksQueryDto): Promise<PaginatedResponse<Book>>;
    findOne(id: number): Promise<Book>;
    create(dto: CreateBookDto): Promise<Book>;
    update(id: number, dto: UpdateBookDto): Promise<Book>;
    updateCover(id: number, coverImage: string): Promise<Book>;
    delete(id: number): Promise<{
        deleted: true;
    }>;
    invalidateBooksCache(): Promise<void>;
    private normalizeQuery;
    private cacheKey;
}
