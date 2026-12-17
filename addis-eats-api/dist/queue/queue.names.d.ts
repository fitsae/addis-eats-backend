export declare const NOTIFICATIONS_QUEUE = "notifications";
export declare const TRIAGE_QUEUE = "triage";
export declare const MAINTENANCE_QUEUE = "maintenance";
export declare const JOB_ORDER_PLACED = "order-placed";
export declare const JOB_CLASSIFY = "classify";
export declare const JOB_SWEEP = "sweep-orphans";
export declare const RETRY_OPTIONS: {
    attempts: number;
    backoff: {
        type: "exponential";
        delay: number;
    };
    removeOnComplete: number;
    removeOnFail: number;
};
