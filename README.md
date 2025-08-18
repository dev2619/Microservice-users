# Fullstack Microservices App

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Redis](https://img.shields.io/badge/Redis-DC382D?style=for-the-badge&logo=redis&logoColor=white)](https://redis.io/)

Una aplicación fullstack moderna construida con microservicios usando **NestJS** para el backend, **React** para el frontend, siguiendo principios de **Clean Architecture** y **Domain-Driven Design**.

## 🏗️ Arquitectura

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│                 │    │                 │    │                 │
│    Frontend     │◄──►│   API Gateway   │◄──►│   User Service  │
│    (React)      │    │    (Nginx)      │    │    (NestJS)     │
│                 │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
                                │                       │
                                │               ┌─────────────────┐
                                │               │                 │
                                └──────────────►│   Post Service  │
                                                │    (NestJS)     │
                                                │                 │
                                                └─────────────────┘
                                                        │
                               ┌─────────────────┬──────┴──────┬─────────────────┐
                               │                 │             │                 │
                       ┌───────▼──────┐  ┌──────▼──────┐  ┌──▼──────────────┐   │
                       │              │  │             │  │                 │   │
                       │ PostgreSQL   │  │    Redis    │  │  Redis Commander│   │
                       │  Database    │  │    Cache    │  │      (UI)       │   │
                       │              │  │             │  │                 │   │
                       └──────────────┘  └─────────────┘  └─────────────────┘   │
```

### Principios de Diseño Aplicados

- **Clean Architecture**: Separación clara entre capas (Domain, Application, Infrastructure, Presentation)
- **SOLID Principles**: Código mantenible y extensible
- **Domain-Driven Design**: Modelado basado en el dominio del negocio
- **Microservices Pattern**: Servicios independientes y especializados
- **CQRS**: Separación de comandos y consultas
- **Repository Pattern**: Abstracción de acceso a datos
- **Dependency Injection**: Inversión de control y testabilidad

## 🚀 Desarrollo Local - Inicio Rápido

### Prerrequisitos

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **pnpm** 8+ (`npm install -g pnpm`)
- **Docker Desktop** ([Download](https://www.docker.com/products/docker-desktop/))
- **Git** ([Download](https://git-scm.com/))

### 🛠️ Configuración Inicial (Una sola vez)

```bash
# 1. Clonar el repositorio
git clone https://github.com/dev2619/fullstack-microservices-app.git
cd fullstack-microservices-app

# 2. Configurar entorno de desarrollo
pnpm run dev:setup

# 3. Instalar todas las dependencias
pnpm install:all
```

### 🐳 Levantar Todos los Servicios

```bash
# Levantar todos los servicios con Docker Compose
pnpm dev

# O con rebuild (si cambiaste Dockerfiles)
pnpm dev:build
```

### 🌐 URLs de Desarrollo Local

| Servicio | URL | Descripción |
|----------|-----|-------------|
| **Frontend** | <http://localhost:3000> | Aplicación React |
| **User Service API** | <http://localhost:3001> | Microservicio de usuarios |
| **Post Service API** | <http://localhost:3002> | Microservicio de posts |
| **PostgreSQL** | localhost:5432 | Base de datos |
| **Redis** | localhost:6379 | Cache y sesiones |
| **Redis Commander** | <http://localhost:8081> | UI para Redis (admin/admin) |

## 🔧 Comandos de Desarrollo

### Gestión de Servicios

```bash
# Ver logs de todos los servicios
pnpm dev:logs

# Ver logs de un servicio específico
pnpm dev:logs:user        # User service
pnpm dev:logs:post        # Post service
pnpm dev:logs:frontend    # Frontend

# Estado de servicios
pnpm dev:status

# Reiniciar servicios
pnpm dev:restart

# Detener todos los servicios
pnpm dev:down
```

### Desarrollo Individual

```bash
# Ejecutar servicios individualmente (requiere DB y Redis activos)
pnpm dev:user              # User service en puerto 3001
pnpm dev:post              # Post service en puerto 3002
pnpm dev:frontend          # Frontend en puerto 3000
```

### Testing

```bash
# Ejecutar todos los tests
pnpm test

# Tests con coverage completo
pnpm test:coverage

# Tests por servicio
pnpm test:user
pnpm test:post
pnpm test:frontend

# Tests E2E
pnpm test:e2e
```

### Linting y Formateo

```bash
# Linting de todo el proyecto
pnpm lint

# Arreglar problemas de linting automáticamente
pnpm lint:fix

# Formatear código con Prettier
pnpm format
```

### Base de Datos

```bash
# Resetear base de datos completamente
pnpm db:reset

# Ejecutar migraciones
pnpm db:migrate

# Poblar con datos de prueba
pnpm db:seed

# Crear backup
pnpm db:backup
```

### Limpieza

```bash
# Limpiar dependencias y builds
pnpm clean

# Limpiar solo Docker (contenedores, imágenes, volúmenes)
pnpm clean:docker

# Limpieza completa (cuidado!)
pnpm clean && pnpm clean:docker
```

## 📁 Estructura del Proyecto

```
fullstack-microservices-app/
├── 📝 README.md                    # Documentación principal
├── 🔧 package.json                 # Scripts raíz y workspaces
├── 🐳 docker-compose.dev.yml       # Docker Compose para desarrollo
├── 🐳 docker-compose.yml           # Docker Compose para producción
├── 🌍 .env.local                   # Variables de entorno locales
├── 🌍 .env.development             # Variables de desarrollo
├── 🌍 .env.production              # Variables de producción
├── 📋 .eslintrc.js                 # Configuración ESLint
├── 🎨 .prettierrc                  # Configuración Prettier
├── 📋 commitlint.config.js         # Convenciones de commit
├── 🚫 .gitignore                   # Archivos ignorados por Git
│
├── 🖥️  backend/                     # Servicios backend
│   ├── 👥 user-service/            # Microservicio de usuarios
│   │   ├── src/
│   │   │   ├── application/        # Casos de uso
│   │   │   │   ├── use-cases/      # Lógica de negocio
│   │   │   │   ├── interfaces/     # Contratos
│   │   │   │   └── dto/            # Data Transfer Objects
│   │   │   ├── domain/             # Entidades y reglas de negocio
│   │   │   │   ├── entities/       # Modelos de dominio
│   │   │   │   ├── repositories/   # Interfaces de repositorio
│   │   │   │   └── services/       # Servicios de dominio
│   │   │   ├── infrastructure/     # Implementaciones técnicas
│   │   │   │   ├── database/       # ORM y configuración DB
│   │   │   │   ├── repositories/   # Implementaciones de repositorio
│   │   │   │   ├── external/       # APIs externas
│   │   │   │   └── config/         # Configuraciones
│   │   │   ├── presentation/       # Controladores y DTOs
│   │   │   │   ├── controllers/    # Endpoints REST
│   │   │   │   ├── dto/            # DTOs de presentación
│   │   │   │   ├── guards/         # Autenticación y autorización
│   │   │   │   └── filters/        # Manejo de excepciones
│   │   │   └── main.ts             # Punto de entrada
│   │   ├── test/                   # Tests del microservicio
│   │   ├── package.json            # Dependencias específicas
│   │   ├── Dockerfile              # Imagen Docker
│   │   └── tsconfig.json           # Configuración TypeScript
│   │
│   ├── 📝 post-service/            # Microservicio de publicaciones
│   │   └── (estructura similar a user-service)
│   │
│   └── 🔗 shared/                  # Código compartido entre servicios
│       ├── interfaces/             # Interfaces comunes
│       ├── dto/                    # DTOs compartidos
│       ├── utils/                  # Utilidades
│       ├── guards/                 # Guards reutilizables
│       ├── filters/                # Filtros de excepción
│       └── types/                  # Tipos TypeScript
│
├── 🎨 frontend/                     # Aplicación React
│   ├── public/                     # Assets públicos
│   ├── src/
│   │   ├── application/            # Casos de uso y servicios
│   │   │   ├── services/           # Servicios de aplicación
│   │   │   ├── hooks/              # Custom hooks
│   │   │   └── store/              # Estado global
│   │   ├── domain/                 # Entidades y modelos
│   │   │   ├── entities/           # Modelos de dominio
│   │   │   ├── repositories/       # Interfaces de repositorio
│   │   │   └── types/              # Tipos de dominio
│   │   ├── infrastructure/         # Implementaciones técnicas
│   │   │   ├── api/                # Clientes HTTP
│   │   │   ├── storage/            # Almacenamiento local
│   │   │   └── config/             # Configuraciones
│   │   ├── presentation/           # Componentes UI
│   │   │   ├── components/         # Atomic Design
│   │   │   │   ├── atoms/          # Componentes básicos
│   │   │   │   ├── molecules/      # Combinaciones de atoms
│   │   │   │   ├── organisms/      # Secciones complejas
│   │   │   │   └── templates/      # Layouts
│   │   │   ├── pages/              # Páginas principales
│   │   │   ├── layouts/            # Layouts reutilizables
│   │   │   └── styles/             # Estilos globales
│   │   ├── shared/                 # Utilidades compartidas
│   │   │   ├── utils/              # Funciones utilitarias
│   │   │   ├── constants/          # Constantes
│   │   │   ├── types/              # Tipos compartidos
│   │   │   └── guards/             # Route guards
│   │   ├── App.tsx                 # Componente raíz
│   │   ├── index.tsx               # Punto de entrada
│   │   └── setupTests.ts           # Configuración de tests
│   ├── package.json                # Dependencias del frontend
│   ├── vite.config.ts              # Configuración Vite
│   ├── tailwind.config.js          # Configuración Tailwind
│   └── Dockerfile                  # Imagen Docker
│
├── 🐳 docker/                       # Configuraciones Docker
│   ├── nginx/                      # Reverse proxy
│   │   ├── nginx.conf              # Configuración principal
│   │   └── default.conf            # Virtual host
│   ├── postgres/                   # Base de datos
│   │   ├── init.sql                # Script de inicialización
│   │   └── backup/                 # Respaldos
│   └── redis/                      # Cache
│       └── redis.conf              # Configuración Redis
│
├── 📚 docs/                         # Documentación
│   ├── api/                        # Documentación de APIs
│   ├── architecture/               # Diagramas de arquitectura
│   ├── deployment/                 # Guías de despliegue
│   └── development/                # Guías de desarrollo
│
├── 🔧 scripts/                      # Scripts de automatización
│   ├── dev-setup.sh               # Configuración inicial
│   ├── reset-db.sh                # Reset de base de datos
│   ├── test-all.sh                # Ejecutar todos los tests
│   ├── docker-clean.sh            # Limpieza de Docker
│   └── backup-db.sh               # Backup de base de datos
│
└── 🔧 .vscode/                     # Configuración VS Code
    ├── settings.json              # Configuración del workspace
    ├── extensions.json            # Extensiones recomendadas
    └── launch.json                # Configuración de debugging
```

## 🧪 Testing

### Estrategia de Testing

- **Unit Tests**: >90% cobertura en backend, >85% en frontend
- **Integration Tests**: Para endpoints y flujos complejos
- **E2E Tests**: Para flujos completos de usuario
- **Contract Tests**: Para comunicación entre microservicios

### Comandos de Testing

```bash
# Tests unitarios con coverage
cd backend/user-service && pnpm test:cov
cd backend/post-service && pnpm test:cov
cd frontend && pnpm test:coverage

# Tests de integración
cd backend/user-service && pnpm test:integration
cd backend/post-service && pnpm test:integration

# Tests E2E
cd backend/user-service && pnpm test:e2e
cd backend/post-service && pnpm test:e2e
```

## 🐛 Debugging

### VS Code Debugging

1. Asegúrate de que los servicios estén corriendo con `pnpm dev`
2. Ve a la pestaña "Run and Debug" en VS Code
3. Selecciona "Debug User Service" o "Debug Post Service"
4. Coloca breakpoints en tu código
5. ¡Debuggea! 🎯

### Debugging Manual

```bash
# User Service (puerto 9229)
cd backend/user-service
npm run start:debug

# Post Service (puerto 9230)  
cd backend/post-service
npm run start:debug
```

Luego conecta tu debugger a `localhost:9229` o `localhost:9230`

### Logs

```bash
# Ver logs en tiempo real
pnpm dev:logs

# Logs específicos por servicio
docker logs -f microservices-user-service-dev
docker logs -f microservices-post-service-dev
docker logs -f microservices-frontend-dev
```

## 🔒 Seguridad

### Variables de Entorno

Usa:

- `.env.local` para desarrollo local (gitignored)
- `.env.development` para desarrollo (valores genéricos)
- `.env.production` para producción (valores seguros)

### JWT Security

```typescript
// Configuración recomendada para producción
JWT_SECRET=super-secure-production-jwt-secret-key-minimum-256-bits
JWT_EXPIRES_IN=1h
JWT_REFRESH_SECRET=super-secure-production-refresh-secret-key-minimum-256-bits
JWT_REFRESH_EXPIRES_IN=7d
```

### Base de Datos

- Usar conexiones SSL en producción
- Credenciales seguras (no usar valores por defecto)
- Backup automático configurado
- Migrations versionadas

## 🚀 Despliegue

### Desarrollo Local

```bash
pnpm dev
```

### Staging/Producción

```bash
docker-compose up -d
```

### Variables de Entorno por Ambiente

| Variable | Local | Development | Production |
|----------|-------|-------------|------------|
| `NODE_ENV` | development | development | production |
| `LOG_LEVEL` | debug | debug | warn |
| `JWT_EXPIRES_IN` | 24h | 24h | 1h |
| `RATE_LIMIT_LIMIT` | 100 | 100 | 50 |

## 📊 Monitoreo

### Health Checks

```bash
# Verificar salud de todos los servicios
pnpm health

# URLs de health check
curl http://localhost:3001/health  # User Service
curl http://localhost:3002/health  # Post Service
curl http://localhost:3000         # Frontend
```

### Métricas

- **Response Time**: <200ms promedio
- **Error Rate**: <1%
- **Uptime**: >99.9%
- **Memory Usage**: Monitoreado por servicio

## 🤝 Contribución

### Git Workflow

1. **Fork** el repositorio
2. **Branch** desde `develop`: `git checkout -b feature/tu-feature`
3. **Commit** siguiendo convenciones: `feat(user-service): add login endpoint`
4. **Push** y crear **Pull Request**

### Convenciones de Commit

```
feat(scope): description     # Nueva característica
fix(scope): description      # Bug fix
docs(scope): description     # Solo documentación
style(scope): description    # Cambios de formato
refactor(scope): description # Refactoring sin cambio funcional
test(scope): description     # Agregar/corregir tests
chore(scope): description    # Tareas de mantenimiento
```

**Scopes válidos**: `user-service`, `post-service`, `frontend`, `shared`, `docker`, `docs`

### Code Review

- ✅ Tests pasan
- ✅ Coverage >85%
- ✅ No code smells
- ✅ Documentación actualizada
- ✅ Sigue convenciones del proyecto

## 🆘 Troubleshooting

### Problemas Comunes

#### "Puerto ya en uso"

```bash
# Ver qué proceso usa el puerto
lsof -i :3000
lsof -i :3001
lsof -i :3002

# Matar proceso
kill -9 <PID>

# O reiniciar Docker
pnpm dev:down && pnpm dev
```

#### "No se puede conectar a la base de datos"

```bash
# Verificar que PostgreSQL esté corriendo
docker ps | grep postgres

# Ver logs de PostgreSQL
docker logs microservices-postgres-dev

# Resetear base de datos
pnpm db:reset
```

#### "Redis connection failed"

```bash
# Verificar Redis
docker ps | grep redis

# Ver logs de Redis
docker logs microservices-redis-dev

# Reiniciar solo Redis
docker-compose -f docker-compose.dev.yml restart redis
```

#### "Frontend no carga"

```bash
# Limpiar cache de Node
rm -rf frontend/node_modules frontend/.vite
cd frontend && pnpm install

# Reiniciar contenedor
docker-compose -f docker-compose.dev.yml restart frontend
```

#### "Tests fallan"

```bash
# Limpiar Jest cache
cd backend/user-service && pnpm test --clearCache
cd backend/post-service && pnpm test --clearCache

# Reinstalar dependencias
pnpm clean:deps && pnpm install:all
```

### Logs Útiles

```bash
# Ver todos los logs
pnpm dev:logs

# Logs con filtro
pnpm dev:logs | grep ERROR
pnpm dev:logs | grep user-service

# Logs de un solo servicio
docker logs microservices-user-service-dev -f --tail 100
```

### Limpiar Todo y Empezar de Nuevo

```bash
# ⚠️ Esto eliminará TODO (contenedores, volúmenes, imágenes)
pnpm clean:docker
pnpm clean
pnpm install:all
pnpm dev:build
```

## 📚 Recursos Adicionales

### Documentación Oficial

- [NestJS Documentation](https://docs.nestjs.com/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Docker Documentation](https://docs.docker.com/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Redis Documentation](https://redis.io/docs/)

### Herramientas Recomendadas

- **VS Code** con las extensiones recomendadas
- **Postman** o **Insomnia** para testing de APIs
- **Docker Desktop** para gestión de contenedores
- **pgAdmin** o **DBeaver** para gestión de PostgreSQL

## 📄 Licencia

MIT License - ver [LICENSE](LICENSE) para más detalles.

## 🚀 Stack

- **Backend**: NestJS + TypeScript + Clean Architecture
- **Frontend**: React + TypeScript + Tailwind CSS
- **Database**: PostgreSQL + TypeORM
- **Cache**: Redis
- **DevOps**: Docker + Docker Compose

---
