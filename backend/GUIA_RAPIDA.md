# 🚀 Guía Rápida - Arduino IoT Backend

## Inicio Rápido

### 1. Instalar y Ejecutar
```bash
cd backend
npm install
npm run start:dev
```

### 2. Probar Endpoints

#### Obtener datos de la última hora
```bash
curl http://localhost:3000/arduino-iot/timeseries
```

#### Obtener datos de un rango específico
```bash
curl "http://localhost:3000/arduino-iot/timeseries?interval=60&from=2025-11-13T17:00:00Z&to=2025-11-13T18:00:00Z"
```

#### Ver información de la propiedad
```bash
curl http://localhost:3000/arduino-iot/property
```

#### Ver todas las propiedades del dispositivo
```bash
curl http://localhost:3000/arduino-iot/properties
```

## 🔧 Configuración

### Variables de Entorno (.env)

El archivo `.env` ya está configurado con tus credenciales:

```env
# Arduino Cloud OAuth2
ARDUINO_CLIENT_ID=gRihOePtmADGP3Gl1cSmQOOpozs3IZhN
ARDUINO_CLIENT_SECRET=4cUoabuBgp8E8oeWhF5JC6tFXI8CnNiF20Y26z7yaLXDfn35Q60PiwR3dAg0rs93

# IDs de Thing y Property
ARDUINO_THING_ID=55dac4d9-9c07-4325-9589-c564c68390e2
ARDUINO_PROPERTY_ID=de732bda-9fcc-4a29-a147-8789c3eedd6c

# Servidor
PORT=3000
```

## 📊 Estructura de Respuestas

### TimeSeries Response
```json
{
  "data": [
    {
      "time": "2025-11-13T17:00:00Z",
      "value": 28
    },
    {
      "time": "2025-11-13T17:01:00Z",
      "value": 28.1
    }
  ]
}
```

### Property Info Response
```json
{
  "id": "de732bda-9fcc-4a29-a147-8789c3eedd6c",
  "name": "temperature",
  "type": "FLOAT",
  "last_value": 28.5,
  "updated_at": "2025-11-13T18:00:00Z"
}
```

## 🎓 Conceptos de NestJS Aplicados

### 1. Módulos
- **ArduinoIotModule**: Encapsula toda la funcionalidad de Arduino IoT
- **ConfigModule**: Maneja variables de entorno de forma global

### 2. Servicios
- **ArduinoAuthService**: Maneja autenticación OAuth2 y cacheo de tokens
- **ArduinoIotService**: Lógica de negocio para consumir API de Arduino

### 3. Controladores
- **ArduinoIotController**: Define endpoints REST y maneja requests HTTP

### 4. Dependency Injection
- Los servicios se inyectan automáticamente en controladores
- HttpService de @nestjs/axios para hacer requests HTTP
- ConfigService para acceder a variables de entorno

### 5. Decoradores
- `@Controller()`: Define un controlador
- `@Get()`: Define endpoint GET
- `@Query()`: Extrae query parameters
- `@Param()`: Extrae parámetros de ruta

## 🔐 Flujo de Autenticación

1. **Primera request**: 
   - ArduinoAuthService solicita token a Arduino Cloud
   - Token se cachea en memoria

2. **Requests subsecuentes**:
   - Se reutiliza token cacheado si aún es válido
   - Se renueva automáticamente si expiró

3. **Seguridad**:
   - Credenciales en `.env` (no en git)
   - Token nunca se expone al frontend
   - Backend actúa como proxy seguro

## 🧪 Testing con curl

### Test 1: Health Check
```bash
curl http://localhost:3000
```

### Test 2: Datos recientes
```bash
curl http://localhost:3000/arduino-iot/timeseries
```

### Test 3: Rango personalizado
```bash
curl "http://localhost:3000/arduino-iot/timeseries?interval=120&from=2025-11-13T16:00:00Z&to=2025-11-13T17:00:00Z"
```

## 📝 Próximas Funcionalidades

- [ ] Agregar endpoint para dispositivo en ngrok
- [ ] WebSockets para datos en tiempo real
- [ ] Frontend React para visualización
- [ ] Caché con Redis
- [ ] Logs estructurados
- [ ] Tests unitarios y e2e

## 🐛 Troubleshooting

### Error: "No se pudo autenticar con Arduino Cloud"
- Verificar credenciales en `.env`
- Revisar que `ARDUINO_CLIENT_ID` y `ARDUINO_CLIENT_SECRET` sean correctos

### Error: "No se pudieron obtener los datos"
- Verificar que `ARDUINO_THING_ID` y `ARDUINO_PROPERTY_ID` sean correctos
- Verificar conectividad a internet

### Puerto 3000 ocupado
- Cambiar `PORT=3001` en `.env`
- O matar proceso: `lsof -ti:3000 | xargs kill`
