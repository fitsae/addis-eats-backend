export interface RequestContext {
    reqId: string;
    userId?: string;
}
export declare function runWithRequestContext<T>(context: RequestContext | undefined, fn: () => T): T;
export declare function currentReqId(): string | undefined;
export declare function currentUserId(): string | undefined;
export declare function setContextUser(userId?: string): void;
