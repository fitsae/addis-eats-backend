"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_worker_threads_1 = require("node:worker_threads");
const ms = Number(node_worker_threads_1.workerData.ms);
const end = Date.now() + ms;
while (Date.now() < end) {
}
node_worker_threads_1.parentPort?.postMessage({ spunMs: ms });
//# sourceMappingURL=spin.worker.js.map