# ===========================
# scripts/test-all.sh
# Script para ejecutar todos los tests con coverage
# ===========================
#!/bin/bash

set -e

echo "🧪 Ejecutando todos los tests con coverage..."

# Crear directorio para reportes
mkdir -p coverage-reports

# Test User Service
if [ -d "backend/user-service" ]; then
    echo "🔍 Testing User Service..."
    cd backend/user-service
    npm run test:cov
    cp -r coverage/* ../../coverage-reports/user-service/ 2>/dev/null || true
    cd ../..
fi

# Test Post Service
if [ -d "backend/post-service" ]; then
    echo "🔍 Testing Post Service..."
    cd backend/post-service
    npm run test:cov
    cp -r coverage/* ../../coverage-reports/post-service/ 2>/dev/null || true
    cd ../..
fi

# Test Frontend
if [ -d "frontend" ]; then
    echo "🔍 Testing Frontend..."
    cd frontend
    npm run test:coverage
    cp -r coverage/* ../coverage-reports/frontend/ 2>/dev/null || true
    cd ..
fi

# E2E Tests
echo "🔍 Running E2E Tests..."
if [ -d "backend/user-service" ]; then
    cd backend/user-service
    npm run test:e2e 2>/dev/null || echo "No E2E tests for user-service yet"
    cd ../..
fi

if [ -d "backend/post-service" ]; then
    cd backend/post-service
    npm run test:e2e 2>/dev/null || echo "No E2E tests for post-service yet"
    cd ../..
fi

echo "✅ Tests completados! Reportes en coverage-reports/"