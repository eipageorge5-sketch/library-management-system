import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ✅ Allow requests from your live Vercel frontend and local development
  app.enableCors({
    origin: [
      'https://library-management-system-f4pl.vercel.app', // live frontend
      'http://localhost:5173',                             // Local dev
      'http://localhost:3000',                             // Local dev fallback
    ],
    credentials: true,
  });

  // Use the port provided by Render, or default to 3000
  const port = process.env.PORT || 3000;
  await app.listen(port);
}
bootstrap();