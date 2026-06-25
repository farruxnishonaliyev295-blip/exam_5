import { BorrowsService } from './borrows.service';
import { BorrowsQueryDto } from './dto/borrows-query.dto';
import { CreateBorrowDto } from './dto/create-borrow.dto';
export declare class BorrowsController {
    private readonly borrowsService;
    constructor(borrowsService: BorrowsService);
    borrow(user: {
        id: number;
    }, dto: CreateBorrowDto): Promise<import("./borrow.model").Borrow>;
    return(user: {
        id: number;
    }, id: string): Promise<import("./borrow.model").Borrow>;
    getMyBorrows(user: {
        id: number;
    }): Promise<import("./borrow.model").Borrow[]>;
    getAllBorrows(query: BorrowsQueryDto): Promise<import("./borrow.model").Borrow[]>;
}
