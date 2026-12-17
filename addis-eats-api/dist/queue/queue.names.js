"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RETRY_OPTIONS = exports.JOB_SWEEP = exports.JOB_CLASSIFY = exports.JOB_ORDER_PLACED = exports.MAINTENANCE_QUEUE = exports.TRIAGE_QUEUE = exports.NOTIFICATIONS_QUEUE = void 0;
exports.NOTIFICATIONS_QUEUE = 'notifications';
exports.TRIAGE_QUEUE = 'triage';
exports.MAINTENANCE_QUEUE = 'maintenance';
exports.JOB_ORDER_PLACED = 'order-placed';
exports.JOB_CLASSIFY = 'classify';
exports.JOB_SWEEP = 'sweep-orphans';
exports.RETRY_OPTIONS = {
    attempts: 5,
    backoff: { type: 'exponential', delay: 1000 },
    removeOnComplete: 500,
    removeOnFail: 1000,
};
//# sourceMappingURL=queue.names.js.map