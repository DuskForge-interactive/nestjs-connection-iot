#!/bin/bash

# Script de inicio rápido para el backend NestJS

echo "🚀 Iniciando Backend NestJS - Arduino IoT Connection"
echo "=================================================="
echo ""

# Verificar si existe .env
if [ ! -f .env ]; then
    echo "⚠️  Archivo .env no encontrado"
    echo "📝 Creando .env desde .env.example..."
    cp .env.example .env
    echo "✅ Archivo .env creado"
    echo ""
    echo "⚠️  IMPORTANTE: Edita el archivo .env con tus credenciales de Arduino Cloud"
    echo "   - ARDUINO_CLIENT_ID"
    echo "   - ARDUINO_CLIENT_SECRET"
    echo "   - ARDUINO_THING_ID"
    echo "   - ARDUINO_PROPERTY_ID"
    echo ""
    read -p "Presiona Enter cuando hayas configurado .env..."
fi

# Verificar si node_modules existe
if [ ! -d "node_modules" ]; then
    echo "📦 Instalando dependencias..."
    npm install
    echo "✅ Dependencias instaladas"
    echo ""
fi

# Iniciar servidor en modo desarrollo
echo "🔥 Iniciando servidor en modo desarrollo..."
echo "📡 El servidor estará disponible en: http://localhost:3000"
echo ""
echo "📋 Endpoints disponibles:"
echo "   - GET http://localhost:3000/arduino-iot/timeseries"
echo "   - GET http://localhost:3000/arduino-iot/property"
echo "   - GET http://localhost:3000/arduino-iot/properties"
echo ""
echo "💡 Presiona Ctrl+C para detener el servidor"
echo ""

npm run start:dev
