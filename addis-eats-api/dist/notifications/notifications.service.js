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
var NotificationsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsService = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const request_context_1 = require("../common/request-context");
const queue_names_1 = require("../queue/queue.names");
let NotificationsService = NotificationsService_1 = class NotificationsService {
    queue;
    logger = new common_1.Logger(NotificationsService_1.name);
    constructor(queue) {
        this.queue = queue;
    }
    orderPlaced(order, lines) {
        const reqId = (0, request_context_1.currentReqId)();
        const payload = {
            orderId: order.id,
            customerId: order.customerId,
            restaurantId: order.restaurantId,
            totalSantim: order.totalSantim,
            lines,
            reqId,
        };
        this.queue
            .add(queue_names_1.JOB_ORDER_PLACED, payload, {
            jobId: `order-placed-${order.id}`,
            removeOnComplete: true,
            removeOnFail: true,
        })
            .then((job) => {
            this.logger.log({
                reqId,
                msg: 'job queued',
                job: 'order-placed',
                jobId: job.id,
                orderId: order.id,
            });
        })
            .catch((err) => this.logger.error({
            reqId,
            msg: 'could not enqueue order-placed',
            orderId: order.id,
            err: String(err),
        }));
    }
};
exports.NotificationsService = NotificationsService;
exports.NotificationsService = NotificationsService = NotificationsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bullmq_1.InjectQueue)(queue_names_1.NOTIFICATIONS_QUEUE)),
    __metadata("design:paramtypes", [Function])
], NotificationsService);
//# sourceMappingURL=notifications.service.js.map