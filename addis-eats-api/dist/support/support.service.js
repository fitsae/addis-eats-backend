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
var SupportService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupportService = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const triage_service_1 = require("../triage/triage.service");
const queue_names_1 = require("../queue/queue.names");
const request_context_1 = require("../common/request-context");
let SupportService = SupportService_1 = class SupportService {
    triage;
    queue;
    logger = new common_1.Logger(SupportService_1.name);
    messages = new Map();
    nextId = 1;
    constructor(triage, queue) {
        this.triage = triage;
        this.queue = queue;
    }
    create(dto) {
        const message = {
            id: this.nextId++,
            name: dto.name,
            phone: dto.phone,
            message: dto.message,
            status: 'PENDING_TRIAGE',
            createdAt: new Date().toISOString(),
        };
        this.messages.set(message.id, message);
        this.queue
            .add(queue_names_1.JOB_CLASSIFY, { id: message.id, message: message.message, reqId: (0, request_context_1.currentReqId)() }, {
            jobId: `triage-${message.id}`,
            removeOnComplete: true,
            removeOnFail: true,
        })
            .catch((err) => this.logger.error(`could not enqueue triage id=${message.id}: ${String(err)}`));
        return { id: message.id, status: 'PENDING_TRIAGE' };
    }
    find(id) {
        return this.messages.get(id);
    }
    async classifyNow(id, text) {
        const verdict = await this.triage.classify(text);
        const message = this.messages.get(id);
        if (!message) {
            this.logger.warn(`triage result dropped, message ${id} no longer exists`);
            return;
        }
        message.status =
            verdict.status === 'classified' ? 'CLASSIFIED' : 'FALLBACK';
        message.category = verdict.category;
        message.confidence = verdict.confidence;
        message.reason = verdict.reason;
    }
    async requeueOrphans(olderThanMs) {
        const cutoff = Date.now() - olderThanMs;
        let requeued = 0;
        for (const m of this.messages.values()) {
            if (m.status === 'PENDING_TRIAGE' && Date.parse(m.createdAt) <= cutoff) {
                await this.queue.add(queue_names_1.JOB_CLASSIFY, { id: m.id, message: m.message }, { jobId: `triage-${m.id}` });
                requeued++;
            }
        }
        return requeued;
    }
};
exports.SupportService = SupportService;
exports.SupportService = SupportService = SupportService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(1, (0, bullmq_1.InjectQueue)(queue_names_1.TRIAGE_QUEUE)),
    __metadata("design:paramtypes", [triage_service_1.TriageService, Function])
], SupportService);
//# sourceMappingURL=support.service.js.map