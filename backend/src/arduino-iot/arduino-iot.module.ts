import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { ArduinoIotController } from './arduino-iot.controller';
import { ArduinoIotService } from './arduino-iot.service';
import { ArduinoAuthService } from '../arduino-auth/arduino-auth.service';

@Module({
  imports: [HttpModule, ConfigModule],
  controllers: [ArduinoIotController],
  providers: [ArduinoIotService, ArduinoAuthService],
  exports: [ArduinoIotService],
})
export class ArduinoIotModule {}
