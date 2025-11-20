# Frontend - Arduino IoT Dashboard

Dashboard web para visualizar datos de sensores IoT de Arduino Cloud en tiempo real.

## 🚀 Inicio Rápido

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar variables de entorno
```bash
cp .env.example .env
```

Edita `.env` si necesitas cambiar la URL del backend:
```env
VITE_API_URL=http://localhost:3000
```

### 3. Iniciar servidor de desarrollo
```bash
npm run dev
```

El frontend estará disponible en `http://localhost:5173`

## 📋 Requisitos

- Node.js v18+
- Backend NestJS corriendo en puerto 3000

## 🛠️ Tecnologías

- **React 19** - Librería UI
- **Vite** - Build tool
- **Recharts** - Gráficos
- **Lucide React** - Iconos
- **Axios** - Cliente HTTP

## 📊 Características

### Dashboard Principal
- ✅ Visualización de temperatura en tiempo real
- ✅ Gráfico de serie temporal (última hora)
- ✅ Estadísticas: actual, promedio, mínima, máxima
- ✅ Auto-refresh cada 30 segundos
- ✅ Lista de todas las propiedades del dispositivo

### Componentes

#### Dashboard
Componente principal que orquesta toda la visualización.

#### TemperatureChart
Gráfico de líneas con Recharts mostrando datos históricos.

#### PropertyCard
Tarjeta que muestra información de cada propiedad del dispositivo.

## 📁 Estructura

```
frontend/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx          # Componente principal
│   │   ├── TemperatureChart.jsx   # Gráfico de temperatura
│   │   └── PropertyCard.jsx       # Tarjeta de propiedad
│   ├── services/
│   │   └── arduinoApi.js          # Cliente API
│   ├── App.jsx                    # App principal
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Estilos globales
├── .env                           # Variables de entorno
├── .env.example                   # Template de configuración
├── package.json                   # Dependencias
└── vite.config.js                 # Configuración Vite
```

## 🔌 API Endpoints Consumidos

| Endpoint | Descripción |
|----------|-------------|
| `GET /arduino-iot/timeseries` | Datos de serie temporal |
| `GET /arduino-iot/properties` | Lista de propiedades |

## 🎨 Características de UI

- **Diseño Responsivo**: Funciona en desktop y móvil
- **Gradientes Modernos**: UI atractiva con degradados
- **Iconos Intuitivos**: Lucide React para mejor UX
- **Auto-refresh**: Actualización automática de datos
- **Loading States**: Indicadores de carga
- **Error Handling**: Mensajes de error claros

## 📝 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview

# Linting
npm run lint
```

## 🔧 Configuración

### Cambiar URL del Backend

Edita `.env`:
```env
VITE_API_URL=http://tu-backend-url:3000
```

### Cambiar Intervalo de Auto-refresh

En `Dashboard.jsx`, línea ~50:
```javascript
const interval = setInterval(() => {
  fetchData();
}, 30000); // Cambiar 30000 (30 segundos)
```

## 🐛 Troubleshooting

### Error: "Network Error"
- Verifica que el backend esté corriendo en puerto 3000
- Revisa que CORS esté habilitado en el backend

### Error: "Cannot read properties"
- Verifica que el backend esté retornando datos correctos
- Revisa la consola del navegador para más detalles

### Gráfico no se muestra
- Verifica que haya datos en el rango de tiempo
- Revisa que Recharts esté instalado correctamente

## 🚀 Deployment

### Build para producción
```bash
npm run build
```

Los archivos se generarán en `dist/`

### Deploy en Netlify/Vercel
1. Conecta tu repositorio
2. Configura build command: `npm run build`
3. Configura output directory: `dist`
4. Agrega variable de entorno: `VITE_API_URL`

## 📚 Recursos

- [React Docs](https://react.dev/)
- [Vite Docs](https://vitejs.dev/)
- [Recharts Docs](https://recharts.org/)
- [Lucide Icons](https://lucide.dev/)

## 🎉 Próximas Mejoras

- [ ] Selector de rango de fechas
- [ ] Múltiples gráficos
- [ ] Exportar datos a CSV
- [ ] Notificaciones en tiempo real
- [ ] Temas claro/oscuro
- [ ] WebSockets para updates en tiempo real
