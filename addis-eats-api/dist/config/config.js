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
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = exports.EnvVars = void 0;
exports.loadConfig = loadConfig;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
require("dotenv/config");
class EnvVars {
    NODE_ENV = 'development';
    PORT = 3000;
    LOG_LEVEL = 'info';
    JWT_ACCESS_SECRET;
    JWT_REFRESH_SECRET;
    ACCESS_TTL_SECONDS = 900;
    REFRESH_TTL_SECONDS = 604800;
    SEED_PASSWORD;
    CORS_ORIGINS = 'http://localhost:5500,http://127.0.0.1:5500';
    APP_URL = 'http://localhost:5500';
    MAILER = 'console';
    REDIS_HOST = 'localhost';
    REDIS_PORT = 6379;
    AI_API_KEY;
    AI_MODEL = 'claude-haiku-5-5';
    AI_TIMEOUT_MS = 8000;
    AI_MAX_TOKENS = 200;
}
exports.EnvVars = EnvVars;
__decorate([
    (0, class_validator_1.IsIn)(['development', 'production', 'test']),
    __metadata("design:type", String)
], EnvVars.prototype, "NODE_ENV", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(65535),
    __metadata("design:type", Number)
], EnvVars.prototype, "PORT", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['error', 'warn', 'info', 'debug', 'trace']),
    __metadata("design:type", String)
], EnvVars.prototype, "LOG_LEVEL", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], EnvVars.prototype, "JWT_ACCESS_SECRET", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], EnvVars.prototype, "JWT_REFRESH_SECRET", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(60),
    __metadata("design:type", Number)
], EnvVars.prototype, "ACCESS_TTL_SECONDS", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(3600),
    __metadata("design:type", Number)
], EnvVars.prototype, "REFRESH_TTL_SECONDS", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], EnvVars.prototype, "SEED_PASSWORD", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EnvVars.prototype, "CORS_ORIGINS", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EnvVars.prototype, "APP_URL", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['console', 'broken']),
    __metadata("design:type", String)
], EnvVars.prototype, "MAILER", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], EnvVars.prototype, "REDIS_HOST", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(65535),
    __metadata("design:type", Number)
], EnvVars.prototype, "REDIS_PORT", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EnvVars.prototype, "AI_API_KEY", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], EnvVars.prototype, "AI_MODEL", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1000),
    __metadata("design:type", Number)
], EnvVars.prototype, "AI_TIMEOUT_MS", void 0);
__decorate([
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], EnvVars.prototype, "AI_MAX_TOKENS", void 0);
function loadConfig(raw) {
    const cfg = (0, class_transformer_1.plainToInstance)(EnvVars, raw, { enableImplicitConversion: true });
    const errors = (0, class_validator_1.validateSync)(cfg, { skipMissingProperties: false });
    if (errors.length > 0) {
        const lines = errors.map((e) => `  ${e.property}: ${Object.values(e.constraints ?? {}).join(', ')}`);
        throw new Error(`Invalid configuration:\n${lines.join('\n')}`);
    }
    return cfg;
}
exports.config = loadConfig(process.env);
//# sourceMappingURL=config.js.map