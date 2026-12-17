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
var MaintenanceProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaintenanceProcessor = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const job_log_1 = require("../queue/job-log");
const queue_names_1 = require("../queue/queue.names");
const support_service_1 = require("../support/support.service");
let MaintenanceProcessor = MaintenanceProcessor_1 = class MaintenanceProcessor extends bullmq_1.WorkerHost {
    support;
    logger = new common_1.Logger(MaintenanceProcessor_1.name);
    constructor(support) {
        super();
        this.support = support;
    }
    async process(job) {
        const requeued = await this.support.requeueOrphans(job.data.olderThanMs);
        this.logger.log(`sweep requeued=${requeued} olderThanMs=${job.data.olderThanMs}`);
        return { requeued };
    }
    onCompleted(job) {
        (0, job_log_1.logJobOutcome)(this.logger, queue_names_1.MAINTENANCE_QUEUE, 'completed', job);
    }
    onFailed(job, err) {
        (0, job_log_1.logJobOutcome)(this.logger, queue_names_1.MAINTENANCE_QUEUE, 'failed', job, err);
    }
};
exports.MaintenanceProcessor = MaintenanceProcessor;
__decorate([
    (0, bullmq_1.OnWorkerEvent)('completed'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Function]),
    __metadata("design:returntype", void 0)
], MaintenanceProcessor.prototype, "onCompleted", null);
__decorate([
    (0, bullmq_1.OnWorkerEvent)('failed'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Error]),
    __metadata("design:returntype", void 0)
], MaintenanceProcessor.prototype, "onFailed", null);
exports.MaintenanceProcessor = MaintenanceProcessor = MaintenanceProcessor_1 = __decorate([
    (0, bullmq_1.Processor)(queue_names_1.MAINTENANCE_QUEUE),
    __metadata("design:paramtypes", [support_service_1.SupportService])
], MaintenanceProcessor);
//# sourceMappingURL=maintenance.processor.js.map