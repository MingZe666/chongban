import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const preferredPort = Number(process.env.PORT ?? 3000);
  const maxAttempts = 10;

  for (let offset = 0; offset < maxAttempts; offset += 1) {
    const port = preferredPort + offset;
    try {
      await app.listen(port);
      console.log(`Backend listening on port ${port}`);
      return;
    } catch (error: any) {
      if (error?.code !== 'EADDRINUSE' || offset === maxAttempts - 1) {
        throw error;
      }
      console.warn(`Port ${port} is in use, retrying with ${port + 1}...`);
    }
  }
}
bootstrap();
