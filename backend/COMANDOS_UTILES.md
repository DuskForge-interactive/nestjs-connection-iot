# 🛠️ Comandos Útiles

## Inicio Rápido

### Opción 1: Script automático
```bash
./start.sh
```

### Opción 2: Manual
```bash
npm install
npm run start:dev
```

## Comandos de Desarrollo

### Iniciar servidor
```bash
# Modo desarrollo (con hot-reload)
npm run start:dev

# Modo debug
npm run start:debug

# Modo producción
npm run build
npm run start:prod
```

### Verificar código
```bash
# Compilar TypeScript
npm run build

# Linter
npm run lint

# Formatear código
npm run format
```

### Testing
```bash
# Tests unitarios
npm run test

# Tests en modo watch
npm run test:watch

# Tests con cobertura
npm run test:cov

# Tests E2E
npm run test:e2e
```

## Comandos de NestJS CLI

### Generar recursos
```bash
# Generar módulo
nest g module nombre-modulo

# Generar controlador
nest g controller nombre-controlador

# Generar servicio
nest g service nombre-servicio

# Generar recurso completo (módulo + controlador + servicio)
nest g resource nombre-recurso
```

### Información del proyecto
```bash
# Ver información del proyecto
nest info

# Ver ayuda
nest --help
```

## Comandos de Testing API

### Con curl

#### 1. Obtener datos de serie temporal (última hora)
```bash
curl http://localhost:3000/arduino-iot/timeseries
```

#### 2. Obtener datos con rango específico
```bash
curl "http://localhost:3000/arduino-iot/timeseries?interval=60&from=2025-11-13T17:00:00Z&to=2025-11-13T18:00:00Z"
```

#### 3. Obtener información de propiedad
```bash
curl http://localhost:3000/arduino-iot/property
```

#### 4. Obtener todas las propiedades
```bash
curl http://localhost:3000/arduino-iot/properties
```

#### 5. Obtener propiedad específica
```bash
curl http://localhost:3000/arduino-iot/property/3783126a-2c05-4784-b49b-dd9fcfbb23ff
```

### Con httpie (más legible)
```bash
# Instalar httpie
sudo apt install httpie  # Ubuntu/Debian
brew install httpie      # macOS

# Usar httpie
http GET http://localhost:3000/arduino-iot/timeseries
http GET http://localhost:3000/arduino-iot/timeseries interval==60 from==2025-11-13T17:00:00Z to==2025-11-13T18:00:00Z
```

### Con jq (formatear JSON)
```bash
# Instalar jq
sudo apt install jq  # Ubuntu/Debian
brew install jq      # macOS

# Usar con curl
curl http://localhost:3000/arduino-iot/timeseries | jq '.'
curl http://localhost:3000/arduino-iot/timeseries | jq '.data[] | select(.value > 28.3)'
```

## Comandos de Gestión

### Ver procesos
```bash
# Ver si el servidor está corriendo
ps aux | grep nest

# Ver puerto 3000
lsof -i :3000

# Matar proceso en puerto 3000
lsof -ti:3000 | xargs kill
```

### Logs
```bash
# Ver logs en tiempo real
npm run start:dev 2>&1 | tee logs.txt

# Ver solo errores
npm run start:dev 2>&1 | grep ERROR
```

### Limpiar proyecto
```bash
# Limpiar build
rm -rf dist

# Limpiar node_modules (reinstalar después)
rm -rf node_modules
npm install

# Limpiar cache de npm
npm cache clean --force
```

## Comandos de Git

### Configuración inicial
```bash
git add .
git commit -m "feat: implementar backend NestJS con Arduino Cloud IoT"
git push origin main
```

### Commits semánticos
```bash
# Nueva funcionalidad
git commit -m "feat: agregar endpoint para timeseries"

# Corrección de bug
git commit -m "fix: corregir autenticación OAuth2"

# Documentación
git commit -m "docs: actualizar README con ejemplos"

# Refactorización
git commit -m "refactor: mejorar estructura de servicios"

# Tests
git commit -m "test: agregar tests unitarios para ArduinoAuthService"
```

## Variables de Entorno

### Ver variables actuales
```bash
cat .env
```

### Editar variables
```bash
nano .env
# o
vim .env
# o
code .env
```

### Validar configuración
```bash
# Verificar que las variables se cargan correctamente
node -e "require('dotenv').config(); console.log(process.env.ARDUINO_CLIENT_ID)"
```

## Debugging

### Debug con VSCode
Crear `.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug NestJS",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "start:debug"],
      "console": "integratedTerminal",
      "restart": true,
      "protocol": "inspector"
    }
  ]
}
```

### Debug con Chrome DevTools
```bash
npm run start:debug
# Abrir chrome://inspect en Chrome
```

## Monitoreo

### Ver uso de recursos
```bash
# CPU y memoria
top
htop

# Específico del proceso node
ps aux | grep node
```

### Benchmark de endpoints
```bash
# Instalar apache bench
sudo apt install apache2-utils

# Benchmark
ab -n 100 -c 10 http://localhost:3000/arduino-iot/timeseries
```

## Docker (Futuro)

### Construir imagen
```bash
docker build -t arduino-iot-backend .
```

### Ejecutar contenedor
```bash
docker run -p 3000:3000 --env-file .env arduino-iot-backend
```

### Docker Compose
```bash
docker-compose up -d
docker-compose logs -f
docker-compose down
```

## Actualizar Dependencias

### Ver dependencias desactualizadas
```bash
npm outdated
```

### Actualizar dependencias
```bash
# Actualizar todas (cuidado)
npm update

# Actualizar una específica
npm install @nestjs/common@latest

# Actualizar NestJS
npm install @nestjs/cli@latest @nestjs/core@latest @nestjs/common@latest
```

## Productividad

### Alias útiles (agregar a ~/.bashrc o ~/.zshrc)
```bash
alias ndev='npm run start:dev'
alias nbuild='npm run build'
alias ntest='npm run test'
alias nlint='npm run lint'

# Recargar shell
source ~/.bashrc  # o source ~/.zshrc
```

### Watch de archivos
```bash
# Ejecutar comando cuando cambian archivos
npm install -g nodemon
nodemon --exec "npm run build" --watch src
```
