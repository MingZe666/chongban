"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const preferredPort = Number(process.env.PORT ?? 3000);
    const maxAttempts = 10;
    for (let offset = 0; offset < maxAttempts; offset += 1) {
        const port = preferredPort + offset;
        try {
            await app.listen(port);
            console.log(`Backend listening on port ${port}`);
            return;
        }
        catch (error) {
            if (error?.code !== 'EADDRINUSE' || offset === maxAttempts - 1) {
                throw error;
            }
            console.warn(`Port ${port} is in use, retrying with ${port + 1}...`);
        }
    }
}
bootstrap();
//# sourceMappingURL=main.js.map