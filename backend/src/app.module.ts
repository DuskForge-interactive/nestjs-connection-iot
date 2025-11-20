import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ArduinoIotModule } from './arduino-iot/arduino-iot.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    ArduinoIotModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
