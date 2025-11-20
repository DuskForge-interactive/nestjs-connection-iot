# NestJS IoT Connection Project

Proyecto de aprendizaje de NestJS con conexión a dispositivos IoT.

## 🎯 Objetivos del Proyecto

### Objetivo Teórico
Aprender el framework NestJS y sus conceptos fundamentales:
- Módulos, Controladores y Servicios
- Dependency Injection
- Configuración con variables de entorno
- Consumo de APIs externas
- Autenticación OAuth2

### Objetivos Prácticos
1. ✅ **Fase 1**: Conexión a Arduino Cloud IoT mediante OAuth2
2. ⏳ **Fase 2**: Conexión a dispositivo en red local mediante ngrok
3. ✅ **Fase 3**: Frontend para visualización de datos

## 📁 Estructura del Proyecto

```
nestjs-connection-iot/
├── backend/              # Backend NestJS (Puerto 3000)
│   ├── src/
│   │   ├── arduino-auth/     # Autenticación OAuth2
│   │   ├── arduino-iot/      # Módulo de Arduino IoT
│   │   └── main.ts
│   ├── .env                  # Variables de entorno (no en git)
│   ├── .env.example          # Ejemplo de configuración
│   ├── README_ARDUINO.md     # Documentación detallada
│   └── GUIA_RAPIDA.md        # Guía de inicio rápido
│
├── frontend/             # Frontend React (Puerto 5173)
│   ├── src/
│   │   ├── components/       # Componentes UI
│   │   │   ├── Dashboard.jsx
│   │   │   ├── TemperatureChart.jsx
│   │   │   └── PropertyCard.jsx
│   │   └── services/         # API client
│   │       └── arduinoApi.js
│   ├── .env                  # Variables de entorno
│   └── README.md             # Documentación frontend
│
├── LEEME_PRIMERO.md      # Inicio rápido
├── INICIAR_TODO.md       # Cómo ejecutar todo
├── PROYECTO_COMPLETO.md  # Estado completo
└── README.md             # Este archivo
```

## 🚀 Inicio Rápido

### Terminal 1 - Backend
```bash
cd backend
npm install
npm run start:dev
```

### Terminal 2 - Frontend
```bash
cd frontend
npm install
npm run dev
```

### Navegador
Abre: `http://localhost:5173`

**Verás:**
- 📊 Dashboard con gráfico de temperatura
- 📈 Estadísticas en tiempo real
- 🔄 Auto-refresh cada 30 segundos
- 📋 Lista de propiedades del dispositivo

**Documentación completa:** Lee `INICIAR_TODO.md`

## 📡 API Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/arduino-iot/timeseries` | Obtiene datos de serie temporal |
| GET | `/arduino-iot/property` | Info de propiedad por defecto |
| GET | `/arduino-iot/property/:id` | Info de propiedad específica |
| GET | `/arduino-iot/properties` | Lista todas las propiedades |

## 🔐 Configuración Arduino Cloud

### Obtener Credenciales OAuth2

1. Ir a [Arduino Cloud](https://cloud.arduino.cc/)
2. Crear una API Key en la sección de configuración
3. Copiar `client_id` y `client_secret`
4. Configurar en `.env`:

```env
ARDUINO_CLIENT_ID=tu_client_id
ARDUINO_CLIENT_SECRET=tu_client_secret
ARDUINO_THING_ID=tu_thing_id
ARDUINO_PROPERTY_ID=tu_property_id
```

## 📚 Documentación

### Para Empezar
- **[LEEME_PRIMERO.md](LEEME_PRIMERO.md)**: Punto de inicio
- **[INICIAR_TODO.md](INICIAR_TODO.md)**: Cómo ejecutar backend + frontend
- **[PROYECTO_COMPLETO.md](PROYECTO_COMPLETO.md)**: Estado completo del proyecto

### Backend
- **[README_ARDUINO.md](backend/README_ARDUINO.md)**: Documentación completa del backend
- **[GUIA_RAPIDA.md](backend/GUIA_RAPIDA.md)**: Guía de inicio rápido
- **[ejemplos-api.http](backend/ejemplos-api.http)**: Ejemplos de requests HTTP

### Frontend
- **[frontend/README.md](frontend/README.md)**: Documentación del dashboard

## 🛠️ Tecnologías

### Backend
- **NestJS** 11.0.1 - Framework backend progresivo
- **TypeScript** 5.7.3 - Lenguaje de programación
- **Axios** 1.13.2 - Cliente HTTP
- **Arduino Cloud API** - API IoT
- **OAuth2** - Autenticación

### Frontend
- **React** 18.3.1 - Librería UI
- **Vite** 7.2.2 - Build tool
- **Recharts** 2.10.3 - Gráficos
- **Lucide React** 0.294.0 - Iconos
- **Axios** 1.6.2 - Cliente HTTP

## 📈 Roadmap

- [x] Configuración inicial del proyecto
- [x] Autenticación OAuth2 con Arduino Cloud
- [x] Endpoints básicos para consumir datos IoT
- [x] Documentación completa del backend
- [x] Frontend React con Vite
- [x] Dashboard con gráficos interactivos
- [x] Auto-refresh de datos
- [x] UI responsiva y moderna
- [ ] Conexión con dispositivo en ngrok
- [ ] WebSockets para tiempo real
- [ ] Selector de rango de fechas
- [ ] Tests unitarios y e2e
- [ ] Docker y deployment

## 🤝 Contribuir

Este es un proyecto de aprendizaje. Siéntete libre de:
- Reportar bugs
- Sugerir mejoras
- Hacer fork y experimentar

## 📝 Licencia

Este proyecto es de código abierto para fines educativos.