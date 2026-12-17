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
var SlowService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SlowService = void 0;
const common_1 = require("@nestjs/common");
const nestjs_pino_1 = require("nestjs-pino");
let SlowService = SlowService_1 = class SlowService {
    logger;
    constructor(logger) {
        this.logger = logger;
        this.logger.setContext(SlowService_1.name);
    }
    async wait(ms) {
        this.logger.info({ ms }, 'starting wait');
        await new Promise((resolve) => setTimeout(resolve, ms));
        this.logger.info({ ms }, 'finished wait');
        return { waitedMs: ms };
    }
};
exports.SlowService = SlowService;
exports.SlowService = SlowService = SlowService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [nestjs_pino_1.PinoLogger])
], SlowService);
//# sourceMappingURL=slow.service.js.map