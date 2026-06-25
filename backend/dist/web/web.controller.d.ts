import { Response } from 'express';
export declare class WebController {
    private render;
    index(res: Response): void;
    books(res: Response): void;
    myBooks(res: Response): void;
    profile(res: Response): void;
    login(res: Response): void;
    register(res: Response): void;
    activate(res: Response): void;
    adminBooks(res: Response): void;
    adminUsers(res: Response): void;
    adminBorrows(res: Response): void;
}
