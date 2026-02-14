"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateEnv = validateEnv;
const REQUIRED_ENV_KEYS = ['DATABASE_URL', 'JWT_SECRET'];
function validateEnv(config) {
    const missingKeys = REQUIRED_ENV_KEYS.filter((key) => {
        const value = config[key];
        return typeof value !== 'string' || value.trim().length === 0;
    });
    if (missingKeys.length > 0) {
        throw new Error(`缺少必填环境变量: ${missingKeys.join(', ')}。请在 apps/backend/.env 中补齐，参考 apps/backend/.env.example`);
    }
    return config;
}
//# sourceMappingURL=env.validation.js.map