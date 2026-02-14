const fs = require('fs');
const path = require('path');

const REQUIRED_KEYS = ['DATABASE_URL', 'JWT_SECRET'];

function parseDotEnv(content) {
  const result = {};
  const lines = content.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const index = trimmed.indexOf('=');
    if (index <= 0) continue;

    const key = trimmed.slice(0, index).trim();
    const rawValue = trimmed.slice(index + 1).trim();
    const value = rawValue.replace(/^"|"$/g, '').replace(/^'|'$/g, '');
    result[key] = value;
  }

  return result;
}

function loadEnvFile() {
  const envPath = path.resolve(process.cwd(), '.env');
  if (!fs.existsSync(envPath)) {
    return { envFromFile: {}, envPath, exists: false };
  }

  const content = fs.readFileSync(envPath, 'utf8');
  return { envFromFile: parseDotEnv(content), envPath, exists: true };
}

function main() {
  const { envFromFile, envPath, exists } = loadEnvFile();

  const merged = {
    ...envFromFile,
    ...process.env,
  };

  const missing = REQUIRED_KEYS.filter((key) => {
    const value = merged[key];
    return typeof value !== 'string' || value.trim().length === 0;
  });

  if (!exists) {
    console.warn(`⚠️ 未找到 .env 文件：${envPath}`);
    console.warn('将继续使用当前 shell 环境变量进行检查。');
  }

  if (missing.length > 0) {
    console.error(`❌ 环境变量检查失败，缺少: ${missing.join(', ')}`);
    console.error('请在 apps/backend/.env 中补齐，参考 apps/backend/.env.example');
    process.exit(1);
  }

  console.log('✅ 环境变量检查通过（DATABASE_URL, JWT_SECRET）');
}

main();
