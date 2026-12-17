"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlockController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const node_worker_threads_1 = require("node:worker_threads");
const path = __importStar(require("node:path"));
const public_decorator_1 = require("../auth/public.decorator");
const api_models_dto_1 = require("../common/dto/api-models.dto");
let BlockController = class BlockController {
    block(ms) {
        const end = Date.now() + ms;
        while (Date.now() < end) {
        }
        return { blockedMs: ms };
    }
    offload(ms) {
        return new Promise((resolve, reject) => {
            const worker = new node_worker_threads_1.Worker(path.join(__dirname, 'spin.worker.js'), {
                workerData: { ms },
            });
            worker.once('message', resolve);
            worker.once('error', reject);
        });
    }
};
exports.BlockController = BlockController;
__decorate([
    (0, public_decorator_1.Public)(),
    (0, swagger_1.ApiOperation)({ summary: 'Block the event loop for ms (demo of lag)' }),
    (0, swagger_1.ApiQuery)({ name: 'ms', required: true, type: Number, example: 100 }),
    (0, swagger_1.ApiOkResponse)({
        type: api_models_dto_1.BlockResponseDto,
        description: 'Returned after blocking.',
    }),
    (0, common_1.Get)('block'),
    __param(0, (0, common_1.Query)('ms', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Object)
], BlockController.prototype, "block", null);
__decorate([
    (0, public_decorator_1.Public)(),
    (0, swagger_1.ApiOperation)({ summary: 'Same work on a worker thread (demo of lag fix)' }),
    (0, swagger_1.ApiQuery)({ name: 'ms', required: true, type: Number, example: 100 }),
    (0, swagger_1.ApiOkResponse)({
        type: api_models_dto_1.OffloadResponseDto,
        description: 'Returned after the worker finishes.',
    }),
    (0, common_1.Get)('offload'),
    __param(0, (0, common_1.Query)('ms', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BlockController.prototype, "offload", null);
exports.BlockController = BlockController = __decorate([
    (0, swagger_1.ApiTags)('probe'),
    (0, common_1.Controller)('probe')
], BlockController);
//# sourceMappingURL=block.controller.js.map