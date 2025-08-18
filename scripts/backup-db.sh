# ===========================
# scripts/backup-db.sh
# Script para backup de base de datos
# ===========================
#!/bin/bash

set -e

BACKUP_DIR="backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/microservices_backup_$TIMESTAMP.sql"

echo "💾 Creando backup de base de datos..."

# Crear directorio de backups
mkdir -p $BACKUP_DIR

# Crear backup
docker exec microservices-postgres-dev pg_dump -U postgres -d microservices_dev > $BACKUP_FILE

echo "✅ Backup creado: $BACKUP_FILE"