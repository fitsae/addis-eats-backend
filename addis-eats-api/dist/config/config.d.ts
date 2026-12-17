import 'dotenv/config';
export declare class EnvVars {
    NODE_ENV: string;
    PORT: number;
    LOG_LEVEL: string;
    JWT_ACCESS_SECRET: string;
    JWT_REFRESH_SECRET: string;
    ACCESS_TTL_SECONDS: number;
    REFRESH_TTL_SECONDS: number;
    SEED_PASSWORD: string;
    CORS_ORIGINS: string;
    APP_URL: string;
    MAILER: string;
    REDIS_HOST: string;
    REDIS_PORT: number;
    AI_API_KEY?: string;
    AI_MODEL: string;
    AI_TIMEOUT_MS: number;
    AI_MAX_TOKENS: number;
}
export declare function loadConfig(raw: Record<string, unknown>): EnvVars;
export declare const config: EnvVars;
