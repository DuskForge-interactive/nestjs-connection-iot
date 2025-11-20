import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class ArduinoAuthService {
  private readonly logger = new Logger(ArduinoAuthService.name);
  private accessToken: string | null = null;
  private tokenExpiry: number | null = null;

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Obtiene un token de acceso válido (reutiliza si aún es válido)
   */
  async getAccessToken(): Promise<string> {
    // Si tenemos un token válido, lo reutilizamos
    if (this.accessToken && this.tokenExpiry && Date.now() < this.tokenExpiry) {
      this.logger.debug('Reutilizando token existente');
      return this.accessToken;
    }

    // Solicitar nuevo token
    this.logger.log('Solicitando nuevo token de acceso');
    return this.requestNewToken();
  }

  /**
   * Solicita un nuevo token OAuth2 usando client_credentials
   */
  private async requestNewToken(): Promise<string> {
    const clientId = this.configService.get<string>('ARDUINO_CLIENT_ID');
    const clientSecret = this.configService.get<string>('ARDUINO_CLIENT_SECRET');
    const tokenUrl = this.configService.get<string>('ARDUINO_TOKEN_URL');
    const audience = this.configService.get<string>('ARDUINO_AUDIENCE');

    if (!clientId || !clientSecret || !tokenUrl || !audience) {
      throw new Error('Configuración de Arduino Cloud incompleta');
    }

    try {
      const response = await firstValueFrom(
        this.httpService.post(
          tokenUrl,
          {
            grant_type: 'client_credentials',
            client_id: clientId,
            client_secret: clientSecret,
            audience: audience,
          },
          {
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
          },
        ),
      );

      this.accessToken = response.data.access_token;
      
      // Configurar expiración (restamos 5 minutos para renovar antes)
      const expiresIn = response.data.expires_in || 3600;
      this.tokenExpiry = Date.now() + (expiresIn - 300) * 1000;

      this.logger.log('Token obtenido exitosamente');
      
      if (!this.accessToken) {
        throw new Error('Token de acceso no recibido');
      }
      
      return this.accessToken;
    } catch (error) {
      this.logger.error('Error al obtener token de acceso', error.response?.data || error.message);
      throw new Error('No se pudo autenticar con Arduino Cloud');
    }
  }

  /**
   * Invalida el token actual (fuerza renovación en próxima solicitud)
   */
  invalidateToken(): void {
    this.accessToken = null;
    this.tokenExpiry = null;
    this.logger.debug('Token invalidado');
  }
}
