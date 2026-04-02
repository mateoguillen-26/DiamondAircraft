#!/bin/bash
# ══════════════════════════════════════════════════════════════════════════════
#  Diamond Aircraft — Deploy to Google Cloud Run
#  Uso: bash deploy.sh
# ══════════════════════════════════════════════════════════════════════════════

set -e  # Detener si cualquier comando falla

# ── Configuración — EDITA ESTOS VALORES ───────────────────────────────────────
PROJECT_ID="diamond-aircraft"          # ID de tu proyecto en Google Cloud
REGION="us-east1"                      # Región más cercana a Florida
SERVICE_NAME="diamond-aircraft-web"    # Nombre del servicio en Cloud Run
IMAGE_NAME="gcr.io/${PROJECT_ID}/${SERVICE_NAME}"

echo ""
echo "╔══════════════════════════════════════════════════╗"
echo "║  Diamond Aircraft — Deploy to Google Cloud Run   ║"
echo "╚══════════════════════════════════════════════════╝"
echo ""
echo "  Proyecto : ${PROJECT_ID}"
echo "  Región   : ${REGION}"
echo "  Servicio : ${SERVICE_NAME}"
echo "  Imagen   : ${IMAGE_NAME}"
echo ""

# ── 1. Verificar que gcloud está instalado ─────────────────────────────────────
if ! command -v gcloud &> /dev/null; then
  echo "❌  gcloud CLI no encontrado. Instálalo desde: https://cloud.google.com/sdk/docs/install"
  exit 1
fi
echo "✅  gcloud encontrado: $(gcloud --version | head -1)"

# ── 2. Configurar el proyecto activo ──────────────────────────────────────────
echo ""
echo "▶  Configurando proyecto: ${PROJECT_ID}..."
gcloud config set project ${PROJECT_ID}

# ── 3. Habilitar APIs necesarias ──────────────────────────────────────────────
echo ""
echo "▶  Habilitando APIs de Google Cloud..."
gcloud services enable \
  run.googleapis.com \
  cloudbuild.googleapis.com \
  containerregistry.googleapis.com \
  --quiet

# ── 4. Build y push de la imagen usando Cloud Build ───────────────────────────
echo ""
echo "▶  Construyendo imagen Docker con Cloud Build..."
echo "   (Esto toma 3-5 minutos la primera vez)"
gcloud builds submit \
  --tag ${IMAGE_NAME}:latest \
  --timeout=15m \
  .

# ── 5. Deploy a Cloud Run ─────────────────────────────────────────────────────
echo ""
echo "▶  Desplegando en Cloud Run..."
gcloud run deploy ${SERVICE_NAME} \
  --image ${IMAGE_NAME}:latest \
  --region ${REGION} \
  --platform managed \
  --allow-unauthenticated \
  --memory 512Mi \
  --cpu 1 \
  --min-instances 0 \
  --max-instances 3 \
  --port 8080 \
  --set-env-vars "NODE_ENV=production" \
  --quiet

# ── 6. Obtener la URL del servicio ────────────────────────────────────────────
echo ""
SERVICE_URL=$(gcloud run services describe ${SERVICE_NAME} \
  --region=${REGION} \
  --format='value(status.url)')

echo "╔══════════════════════════════════════════════════╗"
echo "║  ✅  Deploy completado exitosamente!              ║"
echo "╚══════════════════════════════════════════════════╝"
echo ""
echo "  🌐  URL: ${SERVICE_URL}"
echo ""
echo "  Próximos pasos:"
echo "  1. Agrega variables de entorno en Cloud Run Console"
echo "     (SMTP_HOST, SMTP_USER, SMTP_PASS, CONTACT_EMAIL)"
echo "  2. Configura tu dominio personalizado (diamondaircraft.us)"
echo ""
