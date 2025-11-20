import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { ArduinoAuthService } from '../arduino-auth/arduino-auth.service';

export interface TimeSeriesDataPoint {
  time: string;
  value: number;
}

export interface TimeSeriesResponse {
  data: TimeSeriesDataPoint[];
}

export interface PropertyInfo {
  id: string;
  name: string;
  type: string;
  last_value?: any;
  updated_at?: string;
}

@Injectable()
export class ArduinoIotService {
  private readonly logger = new Logger(ArduinoIotService.name);
  private readonly baseUrl: string;
  private readonly thingId: string;
  private readonly propertyId: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
    private readonly authService: ArduinoAuthService,
  ) {
    this.baseUrl = this.configService.get<string>('ARDUINO_API_BASE_URL') || '';
    this.thingId = this.configService.get<string>('ARDUINO_THING_ID') || '';
    this.propertyId = this.configService.get<string>('ARDUINO_PROPERTY_ID') || '';
  }

  /**
   * Obtiene datos de serie temporal de una propiedad
   */
  async getPropertyTimeSeries(
    interval: number = 60,
    from?: string,
    to?: string,
  ): Promise<TimeSeriesResponse> {
    const token = await this.authService.getAccessToken();
    
    // Si no se proporcionan fechas, usar última hora por defecto
    const toDate = to || new Date().toISOString();
    const fromDate = from || new Date(Date.now() - 3600000).toISOString();

    const url = `${this.baseUrl}/things/${this.thingId}/properties/${this.propertyId}/timeseries`;
    
    this.logger.log(`Obteniendo datos de serie temporal: ${url}`);

    try {
      const response = await firstValueFrom(
        this.httpService.get<TimeSeriesResponse>(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          params: {
            interval,
            from: fromDate,
            to: toDate,
          },
        }),
      );

      this.logger.log(`Datos obtenidos: ${response.data.data.length} puntos`);
      return response.data;
    } catch (error) {
      this.logger.error('Error al obtener serie temporal', error.response?.data || error.message);
      throw new Error('No se pudieron obtener los datos de la serie temporal');
    }
  }

  /**
   * Obtiene información de una propiedad específica
   */
  async getPropertyInfo(propertyId?: string): Promise<PropertyInfo> {
    const token = await this.authService.getAccessToken();
    const propId = propertyId || this.propertyId;
    
    const url = `${this.baseUrl}/things/${this.thingId}/properties/${propId}`;
    
    this.logger.log(`Obteniendo información de propiedad: ${url}`);

    try {
      const response = await firstValueFrom(
        this.httpService.get<PropertyInfo>(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
      );

      return response.data;
    } catch (error) {
      this.logger.error('Error al obtener información de propiedad', error.response?.data || error.message);
      throw new Error('No se pudo obtener la información de la propiedad');
    }
  }

  /**
   * Obtiene todas las propiedades de un Thing
   */
  async getAllProperties(): Promise<PropertyInfo[]> {
    const token = await this.authService.getAccessToken();
    
    const url = `${this.baseUrl}/things/${this.thingId}/properties`;
    
    this.logger.log(`Obteniendo todas las propiedades: ${url}`);

    try {
      const response = await firstValueFrom(
        this.httpService.get<PropertyInfo[]>(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }),
      );

      return response.data;
    } catch (error) {
      this.logger.error('Error al obtener propiedades', error.response?.data || error.message);
      throw new Error('No se pudieron obtener las propiedades');
    }
  }
}
