import { Controller, Get, Query, Param } from '@nestjs/common';
import { ArduinoIotService } from './arduino-iot.service';

@Controller('arduino-iot')
export class ArduinoIotController {
  constructor(private readonly arduinoIotService: ArduinoIotService) {}

  /**
   * GET /arduino-iot/timeseries
   * Obtiene datos de serie temporal de la propiedad configurada
   * 
   * Query params:
   * - interval: intervalo en segundos (default: 60)
   * - from: fecha inicio ISO 8601 (default: hace 1 hora)
   * - to: fecha fin ISO 8601 (default: ahora)
   */
  @Get('timeseries')
  async getTimeSeries(
    @Query('interval') interval?: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    const intervalNum = interval ? parseInt(interval, 10) : 60;
    return this.arduinoIotService.getPropertyTimeSeries(intervalNum, from, to);
  }

  /**
   * GET /arduino-iot/property
   * Obtiene información de la propiedad configurada por defecto
   */
  @Get('property')
  async getDefaultProperty() {
    return this.arduinoIotService.getPropertyInfo();
  }

  /**
   * GET /arduino-iot/property/:id
   * Obtiene información de una propiedad específica por ID
   */
  @Get('property/:id')
  async getProperty(@Param('id') id: string) {
    return this.arduinoIotService.getPropertyInfo(id);
  }

  /**
   * GET /arduino-iot/properties
   * Obtiene todas las propiedades del Thing configurado
   */
  @Get('properties')
  async getAllProperties() {
    return this.arduinoIotService.getAllProperties();
  }
}
