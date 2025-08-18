# ===========================
# scripts/reset-db.sh
# Script para resetear la base de datos
# ===========================
#!/bin/bash

set -e

echo "🔄 Reseteando base de datos de desarrollo..."

# Parar servicios que usan la DB
docker-compose -f docker-compose.dev.yml stop user-service post-service

# Eliminar volumen de PostgreSQL
docker-compose -f docker-compose.dev.yml down -v postgres
docker volume rm microservices-postgres-data-dev 2>/dev/null || true

# Recrear servicios
docker-compose -f docker-compose.dev.yml up -d postgres redis

# Esperar a que PostgreSQL esté listo
echo "⏳ Esperando a que PostgreSQL esté listo..."
sleep 10

# Ejecutar migraciones si existen
if [ -d "backend/user-service" ]; then
    echo "🔧 Ejecutando migraciones de usuario..."
    cd backend/user-service
    npm run migration:run 2>/dev/null || echo "No hay migraciones de usuario"
    cd ../..
fi

if [ -d "backend/post-service" ]; then
    echo "🔧 Ejecutando migraciones de posts..."
    cd backend/post-service
    npm run migration:run 2>/dev/null || echo "No hay migraciones de posts"
    cd ../..
fi

# Reiniciar servicios
docker-compose -f docker-compose.dev.yml up -d

echo "✅ Base de datos reseteada exitosamente!"