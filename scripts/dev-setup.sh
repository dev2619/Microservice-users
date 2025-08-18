#!/bin/bash
# ===========================
# scripts/dev-setup.sh
# Script de configuración inicial para desarrollo local
# ===========================

set -e

echo "🚀 Iniciando configuración de desarrollo local..."

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Función para logging
log() {
    echo -e "${GREEN}[$(date +'%Y-%m-%d %H:%M:%S')] $1${NC}"
}

warn() {
    echo -e "${YELLOW}[$(date +'%Y-%m-%d %H:%M:%S')] WARNING: $1${NC}"
}

error() {
    echo -e "${RED}[$(date +'%Y-%m-%d %H:%M:%S')] ERROR: $1${NC}"
}

# Verificar prerrequisitos
log "Verificando prerrequisitos..."

if ! command -v docker &> /dev/null; then
    error "Docker no está instalado. Por favor instala Docker Desktop."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    error "Docker Compose no está instalado."
    exit 1
fi

if ! command -v node &> /dev/null; then
    error "Node.js no está instalado. Por favor instala Node.js 18+."
    exit 1
fi

if ! command -v pnpm &> /dev/null; then
    warn "PNPM no está instalado. Instalando..."
    npm install -g pnpm
fi

# Verificar versiones
NODE_VERSION=$(node --version)
DOCKER_VERSION=$(docker --version)
log "Node.js: $NODE_VERSION"
log "Docker: $DOCKER_VERSION"

# Crear directorios necesarios
log "Creando estructura de directorios..."
mkdir -p {backend/user-service,backend/post-service,backend/shared,frontend,docker/nginx,docker/postgres,docker/redis,docs,scripts,.vscode}

# Copiar archivo de entorno local
log "Configurando variables de entorno..."
if [ ! -f .env.local ]; then
    cp .env.development .env.local
    log "Archivo .env.local creado. Puedes personalizarlo según tus necesidades."
fi

# Instalar dependencias globales
log "Instalando herramientas CLI globales..."
npm install -g @nestjs/cli create-react-app

# Crear archivos de configuración faltantes
log "Creando archivos de configuración..."

# VSCode settings
cat > .vscode/settings.json << EOF
{
  "typescript.preferences.importModuleSpecifier": "relative",
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "eslint.workingDirectories": [
    "backend/user-service",
    "backend/post-service",
    "frontend"
  ],
  "files.exclude": {
    "**/node_modules": true,
    "**/dist": true,
    "**/build": true
  }
}
EOF

# VSCode extensions
cat > .vscode/extensions.json << EOF
{
  "recommendations": [
    "ms-vscode.vscode-typescript-next",
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "ms-vscode.vscode-json",
    "redhat.vscode-yaml",
    "ms-vscode-remote.remote-containers"
  ]
}
EOF

# VSCode launch configuration para debugging
cat > .vscode/launch.json << EOF
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Debug User Service",
      "type": "node",
      "request": "attach",
      "port": 9229,
      "address": "localhost",
      "localRoot": "\${workspaceFolder}/backend/user-service",
      "remoteRoot": "/app",
      "protocol": "inspector"
    },
    {
      "name": "Debug Post Service",
      "type": "node",
      "request": "attach",
      "port": 9230,
      "address": "localhost",
      "localRoot": "\${workspaceFolder}/backend/post-service",
      "remoteRoot": "/app",
      "protocol": "inspector"
    }
  ]
}
EOF

# Docker init script para PostgreSQL
cat > docker/postgres/init.sql << EOF
-- Inicialización de base de datos para desarrollo
CREATE DATABASE IF NOT EXISTS microservices_dev;
CREATE DATABASE IF NOT EXISTS microservices_test;

-- Crear extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_stat_statements";

-- Usuario para testing
DO
\$do\$
BEGIN
   IF NOT EXISTS (
      SELECT FROM pg_catalog.pg_roles
      WHERE  rolname = 'test_user') THEN
      
      CREATE ROLE test_user LOGIN PASSWORD 'test123';
   END IF;
END
\$do\$;

GRANT ALL PRIVILEGES ON DATABASE microservices_dev TO postgres;
GRANT ALL PRIVILEGES ON DATABASE microservices_test TO test_user;
EOF

# Redis configuration
cat > docker/redis/redis.conf << EOF
# Redis configuration for development
port 6379
bind 0.0.0.0
protected-mode yes
requirepass redis123

# Logging
loglevel notice
logfile ""

# Snapshotting
save 900 1
save 300 10
save 60 10000

# Memory management
maxmemory 256mb
maxmemory-policy allkeys-lru

# Append only file
appendonly yes
appendfilename "appendonly.aof"
appendfsync everysec
EOF

# Nginx config para desarrollo
cat > docker/nginx/default.conf << EOF
upstream frontend {
    server frontend:3000;
}

upstream user-service {
    server user-service:3001;
}

upstream post-service {
    server post-service:3002;
}

server {
    listen 80;
    server_name localhost;

    # Frontend
    location / {
        proxy_pass http://frontend;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }

    # API Users
    location /api/users/ {
        proxy_pass http://user-service/;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }

    # API Posts
    location /api/posts/ {
        proxy_pass http://post-service/;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
EOF

log "✅ Configuración inicial completada!"
echo ""
echo "🚀 Para continuar:"
echo "1. Ejecuta: ${BLUE}pnpm install:all${NC} (instalar dependencias)"
echo "2. Ejecuta: ${BLUE}pnpm dev${NC} (levantar servicios con Docker)"
echo "3. Accede a: ${BLUE}http://localhost:3000${NC} (Frontend)"
echo "4. API Usuarios: ${BLUE}http://localhost:3001${NC}"
echo "5. API Posts: ${BLUE}http://localhost:3002${NC}"
echo "6. Redis UI: ${BLUE}http://localhost:8081${NC} (admin/admin)"
echo ""
echo "📋 Comandos útiles:"
echo "- ${BLUE}pnpm dev:logs${NC} - Ver logs de todos los servicios"
echo "- ${BLUE}pnpm dev:down${NC} - Bajar todos los servicios"
echo "- ${BLUE}pnpm test:coverage${NC} - Ejecutar todos los tests"
echo "- ${BLUE}pnpm db:reset${NC} - Resetear base de datos"