"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupportModule = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const triage_module_1 = require("../triage/triage.module");
const queue_names_1 = require("../queue/queue.names");
const support_controller_1 = require("./support.controller");
const support_service_1 = require("./support.service");
const triage_processor_1 = require("./triage.processor");
let SupportModule = class SupportModule {
};
exports.SupportModule = SupportModule;
exports.SupportModule = SupportModule = __decorate([
    (0, common_1.Module)({
        imports: [
            triage_module_1.TriageModule,
            bullmq_1.BullModule.registerQueue({
                name: queue_names_1.TRIAGE_QUEUE,
                defaultJobOptions: queue_names_1.RETRY_OPTIONS,
            }),
        ],
        controllers: [support_controller_1.SupportController],
        providers: [support_service_1.SupportService, triage_processor_1.TriageProcessor],
        exports: [support_service_1.SupportService],
    })
], SupportModule);
//# sourceMappingURL=support.module.js.map