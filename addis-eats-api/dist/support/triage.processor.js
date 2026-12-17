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
var TriageProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.TriageProcessor = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const request_context_1 = require("../common/request-context");
const job_log_1 = require("../queue/job-log");
const queue_names_1 = require("../queue/queue.names");
const support_service_1 = require("./support.service");
let TriageProcessor = TriageProcessor_1 = class TriageProcessor extends bullmq_1.WorkerHost {
    support;
    logger = new common_1.Logger(TriageProcessor_1.name);
    constructor(support) {
        super();
        this.support = support;
    }
    async process(job) {
        const reqId = job.data.reqId;
        return (0, request_context_1.runWithRequestContext)(reqId ? { reqId } : undefined, async () => {
            const started = Date.now();
            this.logger.log({
                reqId,
                msg: 'triage job started',
                job: 'triage',
                jobId: job.id,
                id: job.data.id,
            });
            await this.support.classifyNow(job.data.id, job.data.message);
            this.logger.log({
                reqId,
                msg: 'triage job completed',
                job: 'triage',
                jobId: job.id,
                id: job.data.id,
                ms: Date.now() - started,
            });
        });
    }
    onCompleted(job) {
        (0, job_log_1.logJobOutcome)(this.logger, queue_names_1.TRIAGE_QUEUE, 'completed', job);
    }
    onFailed(job, err) {
        (0, job_log_1.logJobOutcome)(this.logger, queue_names_1.TRIAGE_QUEUE, 'failed', job, err);
    }
};
exports.TriageProcessor = TriageProcessor;
__decorate([
    (0, bullmq_1.OnWorkerEvent)('completed'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Function]),
    __metadata("design:returntype", void 0)
], TriageProcessor.prototype, "onCompleted", null);
__decorate([
    (0, bullmq_1.OnWorkerEvent)('failed'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Error]),
    __metadata("design:returntype", void 0)
], TriageProcessor.prototype, "onFailed", null);
exports.TriageProcessor = TriageProcessor = TriageProcessor_1 = __decorate([
    (0, bullmq_1.Processor)(queue_names_1.TRIAGE_QUEUE),
    __metadata("design:paramtypes", [support_service_1.SupportService])
], TriageProcessor);
//# sourceMappingURL=triage.processor.js.map