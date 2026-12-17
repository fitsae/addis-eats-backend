"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatEtb = formatEtb;
exports.escapeHtml = escapeHtml;
exports.maskEmail = maskEmail;
function formatEtb(santim) {
    const etb = (santim / 100).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
    return `${etb} ETB`;
}
const HTML_ESCAPES = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
};
function escapeHtml(value) {
    return value.replace(/[&<>"']/g, (c) => HTML_ESCAPES[c]);
}
function maskEmail(address) {
    const [local, domain] = address.split('@');
    return `${local.charAt(0)}***@${domain}`;
}
//# sourceMappingURL=format.js.map