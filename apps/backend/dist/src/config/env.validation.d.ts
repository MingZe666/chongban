type EnvConfig = {
    DATABASE_URL: string;
    JWT_SECRET: string;
    PORT?: string;
};
export declare function validateEnv(config: Record<string, unknown>): EnvConfig;
export {};
