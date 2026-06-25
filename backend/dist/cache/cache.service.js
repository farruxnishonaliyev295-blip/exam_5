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
var CacheService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CacheService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const ioredis_1 = require("ioredis");
let CacheService = CacheService_1 = class CacheService {
    constructor(config) {
        this.logger = new common_1.Logger(CacheService_1.name);
        this.redis = new ioredis_1.default({
            host: config.get('REDIS_HOST', 'localhost'),
            port: Number(config.get('REDIS_PORT', '6379')),
            lazyConnect: true,
            maxRetriesPerRequest: 1,
        });
        this.redis.on('error', (error) => {
            this.logger.warn(`Redis unavailable: ${error.message}`);
        });
    }
    async get(key) {
        try {
            const value = await this.redis.get(key);
            return value ? JSON.parse(value) : null;
        }
        catch {
            return null;
        }
    }
    async set(key, value, ttlSeconds) {
        try {
            await this.redis.set(key, JSON.stringify(value), 'EX', ttlSeconds);
        }
        catch {
            this.logger.warn(`Failed to write cache key ${key}`);
        }
    }
    async deleteByPattern(pattern) {
        try {
            const keys = await this.redis.keys(pattern);
            if (keys.length) {
                await this.redis.del(...keys);
            }
        }
        catch {
            this.logger.warn(`Failed to clear cache pattern ${pattern}`);
        }
    }
    async onModuleDestroy() {
        this.redis.disconnect();
    }
};
exports.CacheService = CacheService;
exports.CacheService = CacheService = CacheService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], CacheService);
//# sourceMappingURL=cache.service.js.map