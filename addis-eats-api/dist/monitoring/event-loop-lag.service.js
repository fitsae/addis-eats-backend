"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventLoopLagService = void 0;
const common_1 = require("@nestjs/common");
const node_perf_hooks_1 = require("node:perf_hooks");
let EventLoopLagService = class EventLoopLagService {
    logger = new common_1.Logger('EventLoopLag');
    histogram = (0, node_perf_hooks_1.monitorEventLoopDelay)({
        resolution: 20,
    });
    timer;
    onModuleInit() {
        this.timer = setInterval(() => {
            const p99 = this.histogram.percentile(99) / 1e6;
            const max = this.histogram.max / 1e6;
            this.logger.log(`event-loop lag p99=${p99.toFixed(1)}ms max=${max.toFixed(1)}ms`);
            this.histogram.reset();
        }, 10_000);
        this.timer.unref();
    }
    onModuleDestroy() {
        clearInterval(this.timer);
    }
};
exports.EventLoopLagService = EventLoopLagService;
exports.EventLoopLagService = EventLoopLagService = __decorate([
    (0, common_1.Injectable)()
], EventLoopLagService);
//# sourceMappingURL=event-loop-lag.service.js.map