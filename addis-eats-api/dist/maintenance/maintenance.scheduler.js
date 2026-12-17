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
var MaintenanceScheduler_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaintenanceScheduler = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const schedule_1 = require("@nestjs/schedule");
const queue_names_1 = require("../queue/queue.names");
let MaintenanceScheduler = MaintenanceScheduler_1 = class MaintenanceScheduler {
    queue;
    logger = new common_1.Logger(MaintenanceScheduler_1.name);
    constructor(queue) {
        this.queue = queue;
    }
    async enqueueWeeklySweep() {
        const day = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Africa/Addis_Ababa',
        }).format(new Date());
        const jobId = `sweep-orphans-${day}`;
        await this.queue.add(queue_names_1.JOB_SWEEP, { olderThanMs: 5 * 60 * 1000 }, { jobId });
        this.logger.log(`enqueued ${queue_names_1.JOB_SWEEP} jobId=${jobId}`);
    }
};
exports.MaintenanceScheduler = MaintenanceScheduler;
__decorate([
    (0, schedule_1.Cron)('0 3 * * 1', { name: 'weekly-sweep', timeZone: 'Africa/Addis_Ababa' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], MaintenanceScheduler.prototype, "enqueueWeeklySweep", null);
exports.MaintenanceScheduler = MaintenanceScheduler = MaintenanceScheduler_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bullmq_1.InjectQueue)(queue_names_1.MAINTENANCE_QUEUE)),
    __metadata("design:paramtypes", [Function])
], MaintenanceScheduler);
//# sourceMappingURL=maintenance.scheduler.js.map