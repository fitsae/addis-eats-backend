"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const argon2 = __importStar(require("argon2"));
const node_crypto_1 = require("node:crypto");
const user_repository_1 = require("./user.repository");
function toPublicUser(user) {
    return { id: user.id, name: user.name, email: user.email, roles: user.roles };
}
let AuthService = class AuthService {
    users;
    jwt;
    config;
    constructor(users, jwt, config) {
        this.users = users;
        this.jwt = jwt;
        this.config = config;
    }
    async register(dto) {
        const email = dto.email.toLowerCase();
        if (await this.users.findByEmail(email)) {
            throw new common_1.ConflictException('Email is already registered');
        }
        const user = await this.users.create({
            id: (0, node_crypto_1.randomUUID)(),
            name: dto.name.trim(),
            email,
            passwordHash: await argon2.hash(dto.password),
            roles: ['customer'],
            refreshHash: null,
        });
        return toPublicUser(user);
    }
    async login(dto) {
        const user = await this.users.findByEmail(dto.email.toLowerCase());
        const valid = user !== undefined &&
            (await argon2.verify(user.passwordHash, dto.password));
        if (!user || !valid) {
            throw new common_1.UnauthorizedException('Invalid email or password');
        }
        return this.issueTokens(user);
    }
    async refresh(refreshToken) {
        const invalid = () => new common_1.UnauthorizedException('Invalid refresh token');
        let payload;
        try {
            payload = await this.jwt.verifyAsync(refreshToken, {
                secret: this.refreshSecret(),
                algorithms: ['HS256'],
            });
        }
        catch {
            throw invalid();
        }
        if (payload.type !== 'refresh') {
            throw invalid();
        }
        const user = await this.users.findById(payload.sub);
        if (!user?.refreshHash ||
            !(await argon2.verify(user.refreshHash, refreshToken))) {
            throw invalid();
        }
        return this.issueTokens(user);
    }
    async issueTokens(user) {
        const accessToken = await this.jwt.signAsync({
            sub: user.id,
            roles: user.roles,
            restaurantId: user.restaurantId,
        });
        const refreshToken = await this.jwt.signAsync({ sub: user.id, type: 'refresh', jti: (0, node_crypto_1.randomUUID)() }, { secret: this.refreshSecret(), expiresIn: this.refreshTtl() });
        await this.users.setRefreshHash(user.id, await argon2.hash(refreshToken));
        return { accessToken, refreshToken };
    }
    refreshSecret() {
        return this.config.getOrThrow('JWT_REFRESH_SECRET');
    }
    refreshTtl() {
        return Number(this.config.getOrThrow('REFRESH_TTL_SECONDS'));
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(user_repository_1.USER_REPOSITORY)),
    __metadata("design:paramtypes", [Object, jwt_1.JwtService,
        config_1.ConfigService])
], AuthService);
//# sourceMappingURL=auth.service.js.map