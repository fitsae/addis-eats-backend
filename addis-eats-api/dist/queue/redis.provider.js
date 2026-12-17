"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisProvider = exports.REDIS = void 0;
const ioredis_1 = __importDefault(require("ioredis"));
const config_1 = require("../config/config");
exports.REDIS = 'REDIS';
exports.redisProvider = {
    provide: exports.REDIS,
    useFactory: () => new ioredis_1.default({
        host: config_1.config.REDIS_HOST,
        port: config_1.config.REDIS_PORT,
        maxRetriesPerRequest: null,
    }),
};
//# sourceMappingURL=redis.provider.js.map