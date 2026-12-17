"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logJobOutcome = logJobOutcome;
function logJobOutcome(logger, queue, outcome, job, err) {
    const data = (job?.data ?? {});
    const fields = {
        reqId: data.reqId,
        queue,
        job: job?.name,
        jobId: job?.id,
        outcome,
        attempts: job?.attemptsMade,
    };
    if (outcome === 'failed') {
        logger.warn({ ...fields, err: err?.message });
    }
    else {
        logger.log({ ...fields, msg: `job ${outcome}` });
    }
}
//# sourceMappingURL=job-log.js.map