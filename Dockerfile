# ══════════════════════════════════════════════════════════════════════════════
#  Diamond Aircraft — Multi-stage Dockerfile
#
#  Stage 1 (builder) : instala deps y compila el frontend React
#  Stage 2 (runtime) : Node.js ligero que sirve el frontend + API
# ══════════════════════════════════════════════════════════════════════════════

# ── Stage 1: Build React frontend ─────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app/frontend

# Copiar solo los manifests primero (cache de capas de Docker)
COPY frontend/package*.json ./
RUN npm ci --silent

# Copiar el resto del código fuente y compilar
COPY frontend/ ./
RUN npm run build
# El resultado queda en /app/frontend/dist


# ── Stage 2: Runtime — Node.js Express ────────────────────────────────────────
FROM node:20-alpine AS runtime

# Directorio de trabajo del backend
WORKDIR /app

# Instalar solo dependencias de producción del backend
COPY backend/package*.json ./
RUN npm ci --only=production --silent

# Copiar código del backend
COPY backend/ ./

# Copiar el frontend compilado dentro de la carpeta pública del backend
COPY --from=builder /app/frontend/dist ./public

# Cloud Run asigna el puerto via la variable PORT (default 8080)
ENV NODE_ENV=production
ENV PORT=8080

EXPOSE 8080

CMD ["node", "src/server.js"]
