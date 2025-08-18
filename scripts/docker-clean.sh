# ===========================
# scripts/docker-clean.sh
# Script para limpieza de Docker
# ===========================
#!/bin/bash

echo "🧹 Limpiando recursos de Docker..."

# Parar todos los contenedores del proyecto
docker-compose -f docker-compose.dev.yml down -v 2>/dev/null || true
docker-compose down -v 2>/dev/null || true

# Eliminar volúmenes del proyecto
docker volume rm microservices-postgres-data-dev 2>/dev/null || true
docker volume rm microservices-redis-data-dev 2>/dev/null || true

# Eliminar imágenes del proyecto
docker images | grep microservices | awk '{print $3}' | xargs docker rmi -f 2>/dev/null || true

# Limpieza general de Docker
docker container prune -f
docker image prune -f
docker volume prune -f
docker network prune -f

echo "✅ Limpieza de Docker completada!"