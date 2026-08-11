import 'reflect-metadata';
import { createServer } from 'node:http';
import { NestFactory } from '@nestjs/core';
import { QnaService } from './ai/qna/qna.service.js';
import { AppModule } from './app.module.js';
import { ConfigService } from './config/config.service.js';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: false });
  app.enableShutdownHooks();
  const config = app.get(ConfigService);
  if (config.environment.NODE_ENV !== 'production') {
    const qna = app.get(QnaService);
    const server = createServer(async (request, response) => {
      if (request.method !== 'POST' || request.url !== '/dev/ask') {
        response.writeHead(404).end();
        return;
      }
      let body = '';
      for await (const chunk of request) body += String(chunk);
      try {
        const value = JSON.parse(body) as { question?: unknown; userId?: unknown };
        const result = await qna.ask({
          question: typeof value.question === 'string' ? value.question : '',
          userId: typeof value.userId === 'string' ? value.userId : 'postman',
        });
        response.writeHead(200, { 'Content-Type': 'application/json' });
        response.end(JSON.stringify(result));
      } catch {
        response.writeHead(400, { 'Content-Type': 'application/json' });
        response.end(JSON.stringify({ error: 'Invalid JSON request.' }));
      }
    });
    server.listen(config.environment.DEV_HTTP_PORT, '127.0.0.1');
  }
}

void bootstrap();
