import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');
  
  // Habilitar CORS para el frontend
  app.enableCors({
    origin: true,
    credentials: true,
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  
  logger.log(`🚀 Aplicación corriendo en: http://localhost:${port}`);
  logger.log(`📡 Endpoints disponibles:`);
  logger.log(`   - GET /arduino-iot/timeseries`);
  logger.log(`   - GET /arduino-iot/property`);
  logger.log(`   - GET /arduino-iot/properties`);
}
bootstrap();
