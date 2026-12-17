"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runWithRequestContext = runWithRequestContext;
exports.currentReqId = currentReqId;
exports.currentUserId = currentUserId;
exports.setContextUser = setContextUser;
const node_async_hooks_1 = require("node:async_hooks");
const storage = new node_async_hooks_1.AsyncLocalStorage();
function runWithRequestContext(context, fn) {
    if (!context?.reqId)
        return fn();
    return storage.run(context, fn);
}
function currentReqId() {
    return storage.getStore()?.reqId;
}
function currentUserId() {
    return storage.getStore()?.userId;
}
function setContextUser(userId) {
    const store = storage.getStore();
    if (store)
        store.userId = userId;
}
//# sourceMappingURL=request-context.js.map