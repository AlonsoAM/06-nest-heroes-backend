#!/bin/bash

echo "🚀 Heroes API - Script de Desarrollo"
echo "=================================="
echo ""
echo "🛑 Terminando procesos existentes..."

# Terminar procesos de Node.js y npm
pkill -f node 2>/dev/null || true
pkill -f npm 2>/dev/null || true
pkill -f nest 2>/dev/null || true

# Esperar un momento
sleep 2

echo "✅ Procesos terminados"
echo ""
echo "🚀 Iniciando servidor de desarrollo..."
echo "📋 Swagger UI se abrirá automáticamente en http://localhost:3000/api/docs"
echo ""

# Ejecutar el servidor
npm run start:dev &

# Guardar el PID del proceso
SERVER_PID=$!

# Esperar un momento para que el servidor se inicie
sleep 5

# Abrir el navegador si es posible
if command -v open >/dev/null 2>&1; then
    echo "🌐 Abriendo Swagger UI en el navegador..."
    open "http://localhost:3000/api/docs" 2>/dev/null || true
elif command -v xdg-open >/dev/null 2>&1; then
    echo "🌐 Abriendo Swagger UI en el navegador..."
    xdg-open "http://localhost:3000/api/docs" 2>/dev/null || true
else
    echo "⚠️  Abre manualmente: http://localhost:3000/api/docs"
fi

echo ""
echo "✅ Servidor iniciado con PID: $SERVER_PID"
echo "🛑 Para detener: Ctrl+C o ejecutar kill $SERVER_PID"