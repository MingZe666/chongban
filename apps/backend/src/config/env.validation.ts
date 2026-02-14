type EnvConfig = {
  DATABASE_URL: string;
  JWT_SECRET: string;
  PORT?: string;
};

const REQUIRED_ENV_KEYS: Array<keyof EnvConfig> = ['DATABASE_URL', 'JWT_SECRET'];

export function validateEnv(config: Record<string, unknown>): EnvConfig {
  const missingKeys = REQUIRED_ENV_KEYS.filter((key) => {
    const value = config[key];
    return typeof value !== 'string' || value.trim().length === 0;
  });

  if (missingKeys.length > 0) {
    throw new Error(
      `缺少必填环境变量: ${missingKeys.join(', ')}。请在 apps/backend/.env 中补齐，参考 apps/backend/.env.example`,
    );
  }

  return config as EnvConfig;
}
