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

La aplicación usa **Client Credentials Flow** de OAuth2 para autenticarse con Arduino Cloud:

1. Solicita token de acceso usando `client_id` y `client_secret`
2. Cachea el token hasta que expire
3. Renueva automáticamente cuando es necesario

**Configuración en `.env`:**
```env
ARDUINO_CLIENT_ID=tu_client_id
ARDUINO_CLIENT_SECRET=tu_client_secret
ARDUINO_TOKEN_URL=https://api2.arduino.cc/iot/v1/clients/token
ARDUINO_AUDIENCE=https://api2.arduino.cc/iot
```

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
