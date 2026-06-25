import { UploadsService } from '../uploads/uploads.service';
import { BooksService } from './books.service';
import { BooksQueryDto } from './dto/books-query.dto';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
export declare class BooksController {
    private readonly booksService;
    private readonly uploadsService;
    constructor(booksService: BooksService, uploadsService: UploadsService);
    findAll(query: BooksQueryDto): Promise<import("../common/types/api-response.type").PaginatedResponse<import("./book.model").Book>>;
    findOne(id: string): Promise<import("./book.model").Book>;
    create(dto: CreateBookDto): Promise<import("./book.model").Book>;
    update(id: string, dto: UpdateBookDto): Promise<import("./book.model").Book>;
    remove(id: string): Promise<{
        deleted: true;
    }>;
    uploadCover(id: string, file: Express.Multer.File): Promise<import("./book.model").Book>;
}
