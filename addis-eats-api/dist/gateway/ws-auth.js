"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifySocketToken = verifySocketToken;
async function verifySocketToken(jwt, client) {
    const header = client.handshake.headers.authorization;
    const fromAuth = client.handshake.auth?.token;
    const token = fromAuth ?? (header?.startsWith('Bearer ') ? header.slice(7) : undefined);
    if (!token) {
        return null;
    }
    try {
        const claims = await jwt.verifyAsync(token, {
            algorithms: ['HS256'],
        });
        return {
            id: claims.sub,
            roles: claims.roles,
            restaurantId: claims.restaurantId,
        };
    }
    catch {
        return null;
    }
}
//# sourceMappingURL=ws-auth.js.map