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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaintenanceController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const swagger_1 = require("@nestjs/swagger");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const api_models_dto_1 = require("../common/dto/api-models.dto");
const queue_names_1 = require("../queue/queue.names");
let MaintenanceController = class MaintenanceController {
    queue;
    constructor(queue) {
        this.queue = queue;
    }
    async enqueueSweep(olderThanMs) {
        const jobId = `sweep-orphans-manual-${Date.now()}`;
        await this.queue.add(queue_names_1.JOB_SWEEP, { olderThanMs: olderThanMs ?? 5 * 60 * 1000 }, { jobId });
        return { queued: true, jobId };
    }
};
exports.MaintenanceController = MaintenanceController;
__decorate([
    (0, roles_decorator_1.Roles)('staff'),
    (0, common_1.HttpCode)(202),
    (0, swagger_1.ApiOperation)({ summary: 'Queue an orphan sweep now (staff)' }),
    (0, swagger_1.ApiQuery)({
        name: 'olderThanMs',
        required: false,
        type: Number,
        example: 300000,
        description: 'Only consider items older than this many milliseconds. Default 5 minutes.',
    }),
    (0, swagger_1.ApiAcceptedResponse)({
        type: api_models_dto_1.MaintenanceSweepDto,
        description: 'Sweep queued; the worker does the work.',
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        type: api_models_dto_1.ErrorResponseDto,
        description: 'Missing, expired or tampered access token.',
    }),
    (0, swagger_1.ApiForbiddenResponse)({ type: api_models_dto_1.ErrorResponseDto, description: 'Not staff.' }),
    (0, common_1.Post)('sweep'),
    __param(0, (0, common_1.Query)('olderThanMs', new common_1.ParseIntPipe({ optional: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], MaintenanceController.prototype, "enqueueSweep", null);
exports.MaintenanceController = MaintenanceController = __decorate([
    (0, swagger_1.ApiTags)('maintenance'),
    (0, swagger_1.ApiBearerAuth)('bearer'),
    (0, common_1.Controller)('maintenance'),
    __param(0, (0, bullmq_1.InjectQueue)(queue_names_1.MAINTENANCE_QUEUE)),
    __metadata("design:paramtypes", [Function])
], MaintenanceController);
//# sourceMappingURL=maintenance.controller.js.map