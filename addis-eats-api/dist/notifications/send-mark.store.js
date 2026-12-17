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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisSendMarkStore = exports.MARK_STORE = void 0;
const common_1 = require("@nestjs/common");
const ioredis_1 = __importDefault(require("ioredis"));
const redis_provider_1 = require("../queue/redis.provider");
exports.MARK_STORE = 'MARK_STORE';
let RedisSendMarkStore = class RedisSendMarkStore {
    redis;
    constructor(redis) {
        this.redis = redis;
    }
    async claim(key) {
        const result = await this.redis.set(`mark:${key}`, '1', 'EX', 2592000, 'NX');
        return result === 'OK';
    }
    async release(key) {
        await this.redis.del(`mark:${key}`);
    }
};
exports.RedisSendMarkStore = RedisSendMarkStore;
exports.RedisSendMarkStore = RedisSendMarkStore = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(redis_provider_1.REDIS)),
    __metadata("design:paramtypes", [ioredis_1.default])
], RedisSendMarkStore);
//# sourceMappingURL=send-mark.store.js.map