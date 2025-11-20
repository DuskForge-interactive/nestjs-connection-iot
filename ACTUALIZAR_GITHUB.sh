#!/bin/bash

# Script para actualizar GitHub con el proyecto completo
# Arduino IoT Dashboard - Backend + Frontend

echo "🚀 Actualizando proyecto en GitHub..."
echo ""

# Verificar si estamos en un repositorio git
if [ ! -d .git ]; then
    echo "❌ No hay repositorio git inicializado"
    echo "Inicializando repositorio..."
    git init
    echo "✅ Repositorio inicializado"
fi

# Agregar todos los archivos
echo "📦 Agregando archivos al staging..."
git add .

# Crear commit con mensaje descriptivo
echo ""
echo "💾 Creando commit..."
git commit -m "✨ Proyecto completo: Backend NestJS + Frontend React con tema oscuro épico

🏗️ Backend:
- ✅ Autenticación OAuth2 con Arduino Cloud
- ✅ 4 Endpoints REST funcionales
- ✅ Cache de tokens
- ✅ CORS habilitado
- ✅ Documentación completa

🎨 Frontend:
- ✅ Dashboard con tema oscuro futurista
- ✅ Gráficos interactivos con Recharts
- ✅ 4 tarjetas de estadísticas con gradientes
- ✅ Auto-refresh cada 30 segundos
- ✅ UI responsiva con Tailwind CSS
- ✅ Efectos de glassmorphism y neón

📚 Documentación:
- ✅ 15+ archivos de documentación
- ✅ Guías de inicio rápido
- ✅ Arquitectura detallada
- ✅ Ejemplos de uso

🛠️ Tecnologías:
- Backend: NestJS, TypeScript, OAuth2
- Frontend: React, Vite, Tailwind CSS, Recharts
- IoT: Arduino Cloud API

🎯 Estado: Fase 1 y 3 completadas
⏳ Pendiente: Fase 2 (dispositivo ngrok)"

# Verificar si hay un remote configurado
if ! git remote | grep -q origin; then
    echo ""
    echo "⚠️  No hay remote 'origin' configurado"
    echo ""
    echo "Para agregar tu repositorio de GitHub, ejecuta:"
    echo "git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git"
    echo ""
    echo "Luego ejecuta este script de nuevo"
    exit 1
fi

# Push a GitHub
echo ""
echo "☁️  Subiendo a GitHub..."
git push -u origin main || git push -u origin master

echo ""
echo "✅ ¡Proyecto actualizado en GitHub exitosamente!"
echo ""
echo "🌐 Revisa tu repositorio en: https://github.com"
echo ""
