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
var NotificationsProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsProcessor = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const user_repository_1 = require("../auth/user.repository");
const catalog_repository_1 = require("../catalog/catalog.repository");
const request_context_1 = require("../common/request-context");
const mailer_interface_1 = require("../mail/mailer.interface");
const queue_names_1 = require("../queue/queue.names");
const job_log_1 = require("../queue/job-log");
const notification_tokens_1 = require("./notification.tokens");
const order_confirmed_template_1 = require("./order-confirmed.template");
const send_mark_store_1 = require("./send-mark.store");
let NotificationsProcessor = NotificationsProcessor_1 = class NotificationsProcessor extends bullmq_1.WorkerHost {
    mailer;
    users;
    catalog;
    appUrl;
    marks;
    logger = new common_1.Logger(NotificationsProcessor_1.name);
    constructor(mailer, users, catalog, appUrl, marks) {
        super();
        this.mailer = mailer;
        this.users = users;
        this.catalog = catalog;
        this.appUrl = appUrl;
        this.marks = marks;
    }
    async process(job) {
        const reqId = job.data.reqId;
        return (0, request_context_1.runWithRequestContext)(reqId ? { reqId } : undefined, async () => {
            const started = Date.now();
            this.logger.log({
                reqId,
                msg: 'job started',
                job: 'order-placed',
                jobId: job.id,
                orderId: job.data.orderId,
            });
            const key = `order-placed:${job.data.orderId}`;
            if (!(await this.marks.claim(key))) {
                this.logger.log({
                    reqId,
                    msg: 'skip duplicate job',
                    job: 'order-placed',
                    jobId: job.id,
                    orderId: job.data.orderId,
                });
                return;
            }
            try {
                await this.send(job.data);
                this.logger.log({
                    reqId,
                    msg: 'job completed',
                    job: 'order-placed',
                    jobId: job.id,
                    orderId: job.data.orderId,
                    ms: Date.now() - started,
                    attempts: (job.attemptsMade ?? 0) + 1,
                });
            }
            catch (err) {
                await this.marks.release(key);
                throw err;
            }
        });
    }
    async send(p) {
        const owner = await this.users.findById(p.customerId);
        if (!owner)
            throw new Error(`owner ${p.customerId} not found`);
        const view = {
            orderId: p.orderId,
            restaurantName: this.catalog.restaurant(p.restaurantId)?.name ?? 'your restaurant',
            lines: p.lines,
            totalSantim: p.totalSantim,
            link: `${this.appUrl}/orders/${p.orderId}`,
        };
        await this.mailer.send({
            to: owner.email,
            subject: (0, order_confirmed_template_1.confirmationSubject)(view),
            html: (0, order_confirmed_template_1.confirmationHtml)(view),
            text: (0, order_confirmed_template_1.confirmationText)(view),
            idempotencyKey: `order-placed:${p.orderId}`,
        });
        this.logger.log({
            reqId: p.reqId,
            msg: 'order-placed sent',
            orderId: p.orderId,
            customerId: p.customerId,
        });
    }
    onCompleted(job) {
        (0, job_log_1.logJobOutcome)(this.logger, queue_names_1.NOTIFICATIONS_QUEUE, 'completed', job);
    }
    onFailed(job, err) {
        (0, job_log_1.logJobOutcome)(this.logger, queue_names_1.NOTIFICATIONS_QUEUE, 'failed', job, err);
    }
};
exports.NotificationsProcessor = NotificationsProcessor;
__decorate([
    (0, bullmq_1.OnWorkerEvent)('completed'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Function]),
    __metadata("design:returntype", void 0)
], NotificationsProcessor.prototype, "onCompleted", null);
__decorate([
    (0, bullmq_1.OnWorkerEvent)('failed'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Error]),
    __metadata("design:returntype", void 0)
], NotificationsProcessor.prototype, "onFailed", null);
exports.NotificationsProcessor = NotificationsProcessor = NotificationsProcessor_1 = __decorate([
    (0, bullmq_1.Processor)(queue_names_1.NOTIFICATIONS_QUEUE),
    __param(0, (0, common_1.Inject)(mailer_interface_1.MAILER)),
    __param(1, (0, common_1.Inject)(user_repository_1.USER_REPOSITORY)),
    __param(3, (0, common_1.Inject)(notification_tokens_1.APP_URL)),
    __param(4, (0, common_1.Inject)(send_mark_store_1.MARK_STORE)),
    __metadata("design:paramtypes", [Object, Object, catalog_repository_1.CatalogRepository, String, Object])
], NotificationsProcessor);
//# sourceMappingURL=notifications.processor.js.map