"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaintenanceModule = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const queue_names_1 = require("../queue/queue.names");
const support_module_1 = require("../support/support.module");
const maintenance_controller_1 = require("./maintenance.controller");
const maintenance_processor_1 = require("./maintenance.processor");
const maintenance_scheduler_1 = require("./maintenance.scheduler");
let MaintenanceModule = class MaintenanceModule {
};
exports.MaintenanceModule = MaintenanceModule;
exports.MaintenanceModule = MaintenanceModule = __decorate([
    (0, common_1.Module)({
        imports: [
            support_module_1.SupportModule,
            bullmq_1.BullModule.registerQueue({
                name: queue_names_1.MAINTENANCE_QUEUE,
                defaultJobOptions: queue_names_1.RETRY_OPTIONS,
            }),
        ],
        controllers: [maintenance_controller_1.MaintenanceController],
        providers: [maintenance_scheduler_1.MaintenanceScheduler, maintenance_processor_1.MaintenanceProcessor],
    })
], MaintenanceModule);
//# sourceMappingURL=maintenance.module.js.map