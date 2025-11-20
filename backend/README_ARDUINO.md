# Arduino IoT Cloud - Backend NestJS

Backend simple para consumir datos de Arduino IoT Cloud usando OAuth2 y exponer endpoints REST para un frontend.

## 🎯 Objetivos

1. **Teórico**: Aprender el framework NestJS
2. **Práctico**: 
   - Conectar con dispositivo IoT mediante Arduino Cloud (OAuth2)
   - Preparar para futuras conexiones con ngrok

## 📋 Requisitos

- Node.js (v18 o superior)
- npm
- Cuenta de Arduino Cloud con credenciales OAuth2

## 🚀 Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Configurar variables de entorno:
```bash
# El archivo .env ya está creado con las credenciales
# Verificar que contenga:
# - ARDUINO_CLIENT_ID
# - ARDUINO_CLIENT_SECRET
# - ARDUINO_THING_ID
# - ARDUINO_PROPERTY_ID
```

## ▶️ Ejecutar la aplicación

### Modo desarrollo
```bash
npm run start:dev
```

### Modo producción
```bash
npm run build
npm run start:prod
```

La aplicación correrá en `http://localhost:3000`

## 📡 Endpoints Disponibles

### 1. Obtener Serie Temporal
```
GET /arduino-iot/timeseries
```

**Query Parameters:**
- `interval` (opcional): Intervalo en segundos (default: 60)
- `from` (opcional): Fecha inicio en formato ISO 8601 (default: hace 1 hora)
- `to` (opcional): Fecha fin en formato ISO 8601 (default: ahora)

**Ejemplo:**
```bash
curl "http://localhost:3000/arduino-iot/timeseries?interval=60&from=2025-11-13T17:00:00Z&to=2025-11-13T18:00:00Z"
```

**Respuesta:**
```json
{
  "data": [
    {
      "time": "2025-11-13T17:00:00Z",
      "value": 28
    },
    {
      "time": "2025-11-13T17:01:00Z",
      "value": 28
    }
  ]
}
```

### 2. Obtener Información de Propiedad
```
GET /arduino-iot/property
```

Obtiene información de la propiedad configurada por defecto.

**Ejemplo:**
```bash
curl http://localhost:3000/arduino-iot/property
```

### 3. Obtener Propiedad Específica
```
GET /arduino-iot/property/:id
```

**Ejemplo:**
```bash
curl http://localhost:3000/arduino-iot/property/3783126a-2c05-4784-b49b-dd9fcfbb23ff
```

### 4. Obtener Todas las Propiedades
```
GET /arduino-iot/properties
```

Lista todas las propiedades del Thing configurado.

**Ejemplo:**
```bash
curl http://localhost:3000/arduino-iot/properties
```

## 🔐 Autenticación OAuth2

Esta app implementa el estándar OAuth 2.0 usando el flujo **Client Credentials** (a veces llamado informalmente "omniauth 2"), ideal para comunicación servidor-a-servidor sin interacción de usuario.

### Teoría en 1 minuto

- **Qué es**: Un protocolo para obtener un `access_token` y autorizar llamadas a una API.
- **Client Credentials**: El servidor (nuestro backend) se autentica con `client_id` y `client_secret` directamente frente al proveedor (Arduino Cloud) para obtener el token. No hay login de usuario ni redirecciones.
- **Por qué en IoT**: Los servicios IoT suelen exponer APIs para que otros servidores consuman datos. Este flujo evita exponer secretos en el frontend o en dispositivos, usa tokens de corta duración y permite rotación/renovación segura.

### Variables necesarias (backend/.env)

```env
ARDUINO_CLIENT_ID=tu_client_id
ARDUINO_CLIENT_SECRET=tu_client_secret
ARDUINO_TOKEN_URL=https://api2.arduino.cc/iot/v1/clients/token
ARDUINO_AUDIENCE=https://api2.arduino.cc/iot
ARDUINO_API_BASE_URL=https://api2.arduino.cc/iot/v2
ARDUINO_THING_ID=tu_thing_id
ARDUINO_PROPERTY_ID=tu_property_id
```

### Paso a paso con NestJS (implementación real)

  Archivo: `backend/src/app.module.ts`  
  Clave: `ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' })`

  Archivo: `backend/src/arduino-auth/arduino-auth.service.ts`  
  Qué hace: obtiene, cachea y renueva el token.
  - `getAccessToken()` reutiliza el token si no ha expirado; si expiró, llama a `requestNewToken()`.
  - `requestNewToken()` hace POST a `ARDUINO_TOKEN_URL` con `grant_type=client_credentials`, `client_id`, `client_secret`, `audience`. Usa `Content-Type: application/x-www-form-urlencoded`.
  - Ajuste de expiración: `tokenExpiry = now + (expires_in - 300) * 1000` (renovar 5 min antes).
  - `invalidateToken()` fuerza renovación en la próxima solicitud.

  Snippet (resumen):
  ```ts
  // backend/src/arduino-auth/arduino-auth.service.ts
  async getAccessToken(): Promise<string> {
    if (this.accessToken && this.tokenExpiry && Date.now() < this.tokenExpiry) {
      return this.accessToken;
    }
    return this.requestNewToken();
  }
  ```

  Archivo: `backend/src/arduino-iot/arduino-iot.module.ts`  
  Importa `HttpModule` y `ConfigModule`. Declara `ArduinoAuthService` y `ArduinoIotService` como providers (singletons).

  Archivo: `backend/src/arduino-iot/arduino-iot.service.ts`  
  Obtiene el token via `this.authService.getAccessToken()` y lo envía en `Authorization: Bearer <token>`.

  Snippet (resumen):
  ```ts
  // backend/src/arduino-iot/arduino-iot.service.ts
  const token = await this.authService.getAccessToken();
  const response = await firstValueFrom(
    this.httpService.get(url, { headers: { Authorization: `Bearer ${token}` } })
  );
  ```

  Archivo: `backend/src/arduino-iot/arduino-iot.controller.ts`  
  Endpoints: `GET /arduino-iot/timeseries`, `GET /arduino-iot/property`, `GET /arduino-iot/property/:id`, `GET /arduino-iot/properties`.

  Archivo: `frontend/src/services/arduinoApi.js`  
  El frontend no maneja OAuth; usa endpoints del backend.

### Flujo end-to-end de una petición

1. Frontend llama al backend: `GET /arduino-iot/timeseries`.
2. `ArduinoIotService` pide `token` a `ArduinoAuthService`.
3. Si el token está vigente → se reutiliza; si no → se solicita uno nuevo a Arduino Cloud.
4. El backend llama a Arduino Cloud con `Authorization: Bearer <token>`.
5. Arduino Cloud responde con datos → el backend los devuelve al frontend.

### Ejemplo rápido (curl)

```bash
curl "http://localhost:3000/arduino-iot/timeseries?interval=60"
```

### Errores comunes y cómo resolver

- 401/403 (Arduino Cloud): revisa `CLIENT_ID`, `CLIENT_SECRET`, `AUDIENCE`, `TOKEN_URL` y expiración del token.
- 400 al pedir token: asegúrate del header `Content-Type: application/x-www-form-urlencoded` y del `audience` correcto.
- 404 en recursos IoT: valida `ARDUINO_THING_ID` y `ARDUINO_PROPERTY_ID`.
- Reloj del sistema: sincroniza NTP para evitar expiraciones prematuras.
- CORS en desarrollo: habilita CORS en NestJS si frontend y backend están en orígenes distintos.

## 📁 Estructura del Proyecto

```
backend/
├── src/
│   ├── arduino-auth/
│   │   └── arduino-auth.service.ts    # Servicio de autenticación OAuth2
│   ├── arduino-iot/
│   │   ├── arduino-iot.controller.ts  # Controlador REST
│   │   ├── arduino-iot.service.ts     # Lógica de negocio
│   │   └── arduino-iot.module.ts      # Módulo NestJS
│   ├── app.module.ts                  # Módulo principal
│   └── main.ts                        # Punto de entrada
├── .env                               # Variables de entorno (no en git)
├── .env.example                       # Ejemplo de configuración
└── package.json
```

## 🧪 Probar con Postman

Importa la colección Postman incluida en el proyecto para probar los endpoints fácilmente.

## 🔜 Próximos Pasos

1. ✅ Backend básico con Arduino Cloud
2. ⏳ Agregar conexión con dispositivo en red ngrok
3. ⏳ Crear frontend para visualizar datos
4. ⏳ Implementar WebSockets para datos en tiempo real

## 📚 Recursos

- [NestJS Documentation](https://docs.nestjs.com/)
- [Arduino Cloud API](https://www.arduino.cc/reference/en/iot/api/)
- [OAuth2 Client Credentials](https://oauth.net/2/grant-types/client-credentials/)
