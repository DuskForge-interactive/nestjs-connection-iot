# 🏗️ Arquitectura del Backend

## Diagrama de Flujo

```
┌─────────────┐
│   Frontend  │ (Próxima fase)
│  (React/Vue)│
└──────┬──────┘
       │ HTTP Request
       ▼
┌─────────────────────────────────────────┐
│         NestJS Backend (Puerto 3000)     │
│                                          │
│  ┌────────────────────────────────────┐ │
│  │   ArduinoIotController             │ │
│  │   - GET /arduino-iot/timeseries    │ │
│  │   - GET /arduino-iot/property      │ │
│  │   - GET /arduino-iot/properties    │ │
│  └─────────────┬──────────────────────┘ │
│                │                         │
│                ▼                         │
│  ┌────────────────────────────────────┐ │
│  │   ArduinoIotService                │ │
│  │   - getPropertyTimeSeries()        │ │
│  │   - getPropertyInfo()              │ │
│  │   - getAllProperties()             │ │
│  └─────────────┬──────────────────────┘ │
│                │                         │
│                ▼                         │
│  ┌────────────────────────────────────┐ │
│  │   ArduinoAuthService               │ │
│  │   - getAccessToken()               │ │
│  │   - Token Caching                  │ │
│  │   - Auto-renewal                   │ │
│  └─────────────┬──────────────────────┘ │
│                │                         │
└────────────────┼─────────────────────────┘
                 │ OAuth2 Token Request
                 ▼
┌─────────────────────────────────────────┐
│     Arduino Cloud OAuth2 Server         │
│  https://api2.arduino.cc/iot/v1/        │
│         clients/token                   │
└─────────────────────────────────────────┘
                 │ Access Token
                 ▼
┌─────────────────────────────────────────┐
│      Arduino Cloud IoT API              │
│  https://api2.arduino.cc/iot/v2/        │
│                                          │
│  - /things/{id}/properties              │
│  - /things/{id}/properties/{id}         │
│  - /things/{id}/properties/{id}/        │
│    timeseries                           │
└─────────────────────────────────────────┘
                 │
                 ▼
        ┌───────────────┐
        │ Arduino Thing │
        │  (Dispositivo │
        │      IoT)     │
        └───────────────┘
```

## Componentes Principales

### 1. **ArduinoIotController**
- **Responsabilidad**: Manejar requests HTTP del cliente
- **Endpoints**:
  - `GET /arduino-iot/timeseries` - Datos históricos
  - `GET /arduino-iot/property` - Info de propiedad
  - `GET /arduino-iot/properties` - Lista de propiedades
- **Decoradores**: `@Controller`, `@Get`, `@Query`, `@Param`

### 2. **ArduinoIotService**
- **Responsabilidad**: Lógica de negocio para consumir Arduino API
- **Métodos**:
  - `getPropertyTimeSeries()` - Obtiene datos de serie temporal
  - `getPropertyInfo()` - Obtiene info de una propiedad
  - `getAllProperties()` - Lista todas las propiedades
- **Dependencias**: HttpService, ConfigService, ArduinoAuthService

### 3. **ArduinoAuthService**
- **Responsabilidad**: Autenticación OAuth2 con Arduino Cloud
- **Características**:
  - Token caching en memoria
  - Auto-renovación antes de expiración
  - Manejo de errores de autenticación
- **Flujo OAuth2**: Client Credentials Grant

### 4. **ConfigModule**
- **Responsabilidad**: Gestión de variables de entorno
- **Configuración**: Global, carga desde `.env`
- **Variables**:
  - Credenciales OAuth2
  - URLs de API
  - IDs de Thing y Property

## Flujo de una Request

### Ejemplo: GET /arduino-iot/timeseries

```
1. Cliente hace request
   ↓
2. ArduinoIotController recibe request
   - Extrae query params (interval, from, to)
   ↓
3. Llama a ArduinoIotService.getPropertyTimeSeries()
   ↓
4. ArduinoIotService solicita token
   ↓
5. ArduinoAuthService verifica cache
   - Si token válido → retorna token cacheado
   - Si expirado → solicita nuevo token
   ↓
6. ArduinoAuthService hace POST a /clients/token
   - Envía client_id, client_secret, audience
   - Recibe access_token
   - Cachea token con timestamp de expiración
   ↓
7. ArduinoIotService hace GET a /timeseries
   - Header: Authorization: Bearer {token}
   - Params: interval, from, to
   ↓
8. Arduino Cloud retorna datos
   ↓
9. ArduinoIotService retorna datos al Controller
   ↓
10. Controller retorna JSON al cliente
```

## Patrones de Diseño Utilizados

### 1. **Dependency Injection (DI)**
```typescript
constructor(
  private readonly httpService: HttpService,
  private readonly configService: ConfigService,
  private readonly authService: ArduinoAuthService,
) {}
```

### 2. **Service Layer Pattern**
- Separación de lógica de negocio (Service) y manejo de requests (Controller)

### 3. **Singleton Pattern**
- Los servicios son singleton por defecto en NestJS
- Token cache compartido entre todas las requests

### 4. **Proxy Pattern**
- Backend actúa como proxy seguro entre frontend y Arduino Cloud
- Oculta credenciales OAuth2 del cliente

### 5. **Strategy Pattern**
- Diferentes métodos para obtener diferentes tipos de datos
- Fácil extensión para nuevos endpoints

## Seguridad

### 1. **Credenciales**
- ✅ Almacenadas en `.env` (no en código)
- ✅ `.env` en `.gitignore`
- ✅ `.env.example` como plantilla

### 2. **Token Management**
- ✅ Token nunca expuesto al cliente
- ✅ Renovación automática
- ✅ Cache en memoria (no persistente)

### 3. **CORS**
- ✅ Habilitado para desarrollo
- ⚠️ Configurar origins específicos en producción

## Escalabilidad

### Mejoras Futuras

1. **Cache Distribuido**
   - Usar Redis para token cache
   - Compartir entre múltiples instancias

2. **Rate Limiting**
   - Limitar requests por IP
   - Evitar abusos

3. **Queue System**
   - Bull/BullMQ para requests pesadas
   - Procesamiento asíncrono

4. **WebSockets**
   - Datos en tiempo real
   - Reducir polling

5. **Database**
   - Almacenar datos históricos
   - Reducir llamadas a Arduino API

## Testing

### Estructura de Tests (Próxima fase)

```
backend/
├── src/
│   ├── arduino-auth/
│   │   ├── arduino-auth.service.ts
│   │   └── arduino-auth.service.spec.ts  ← Unit tests
│   ├── arduino-iot/
│   │   ├── arduino-iot.controller.ts
│   │   ├── arduino-iot.controller.spec.ts ← Unit tests
│   │   ├── arduino-iot.service.ts
│   │   └── arduino-iot.service.spec.ts    ← Unit tests
└── test/
    └── app.e2e-spec.ts                    ← E2E tests
```

## Monitoreo y Logs

### Logs Implementados

```typescript
this.logger.log('Token obtenido exitosamente');
this.logger.debug('Reutilizando token existente');
this.logger.error('Error al obtener token', error);
```

### Niveles de Log
- `log`: Información general
- `debug`: Debugging detallado
- `error`: Errores y excepciones
- `warn`: Advertencias

## Variables de Entorno

```env
# OAuth2 Configuration
ARDUINO_CLIENT_ID=...
ARDUINO_CLIENT_SECRET=...
ARDUINO_TOKEN_URL=https://api2.arduino.cc/iot/v1/clients/token
ARDUINO_AUDIENCE=https://api2.arduino.cc/iot

# API Configuration
ARDUINO_API_BASE_URL=https://api2.arduino.cc/iot/v2

# Thing Configuration
ARDUINO_THING_ID=55dac4d9-9c07-4325-9589-c564c68390e2
ARDUINO_PROPERTY_ID=de732bda-9fcc-4a29-a147-8789c3eedd6c

# Server Configuration
PORT=3000
```

## Próximas Integraciones

### Fase 2: Dispositivo en ngrok

```
┌─────────────┐
│   Backend   │
└──────┬──────┘
       │
       ├─────► Arduino Cloud (OAuth2)
       │
       └─────► ngrok URL ──► Dispositivo Local
```

### Fase 3: Frontend

```
┌─────────────┐
│  Frontend   │
│  React/Vue  │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Backend   │
│   NestJS    │
└─────────────┘
```
