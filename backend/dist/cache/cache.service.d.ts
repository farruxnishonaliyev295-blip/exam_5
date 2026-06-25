import { OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
export declare class CacheService implements OnModuleDestroy {
    private readonly logger;
    private readonly redis;
    constructor(config: ConfigService);
    get<T>(key: string): Promise<T | null>;
    set<T>(key: string, value: T, ttlSeconds: number): Promise<void>;
    deleteByPattern(pattern: string): Promise<void>;
    onModuleDestroy(): Promise<void>;
}
