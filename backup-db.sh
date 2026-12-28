#!/usr/bin/env bash
set -euo pipefail

# Navigate to script directory (project root)
cd "$(dirname "$0")"

# Load environment variables from .env if present
if [ -f .env ]; then
  set -a
  source .env
  set +a
fi

PG_CONTAINER="plastid-postgres-prod"
NETWORK="plastid-prod_default"
PG_USER="${POSTGRES_USER}"
PG_DB="${POSTGRES_DB}"
MINIO_USER="${MINIO_ROOT_USER}"
MINIO_PASS="${MINIO_ROOT_PASSWORD}"
MEDIA_BUCKET="${S3_BUCKET}"
BACKUP_BUCKET="${BACKUP_BUCKET:-plastid-backups}"

TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
DB_BACKUP_FILE="${PG_DB}_${TIMESTAMP}.sql.gz"
MEDIA_BACKUP_FILE="${MEDIA_BUCKET}_${TIMESTAMP}.tar.gz"
TMP_DIR=$(mktemp -d "/tmp/plastid-backup-${TIMESTAMP}.XXXXXX")
DB_TMP_PATH="${TMP_DIR}/${DB_BACKUP_FILE}"
MEDIA_EXPORT_DIR="${TMP_DIR}/media"
MEDIA_TMP_PATH="${TMP_DIR}/${MEDIA_BACKUP_FILE}"

mkdir -p "$MEDIA_EXPORT_DIR"

cleanup() {
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT

echo "[1/4] Dumping database '${PG_DB}' from container '${PG_CONTAINER}'..."
docker exec "$PG_CONTAINER" pg_dump -U "$PG_USER" -d "$PG_DB" --clean --if-exists | gzip > "$DB_TMP_PATH"

echo "[2/4] Exporting media files from MinIO bucket '${MEDIA_BUCKET}'..."
docker run --rm \
  --network "$NETWORK" \
  -e MC_CONFIG_DIR=/tmp/.mc \
  -v "${MEDIA_EXPORT_DIR}:/export" \
  --entrypoint /bin/sh \
  bitnamilegacy/minio-client:latest -c "
    mc alias set myminio http://minio:9000 '$MINIO_USER' '$MINIO_PASS' >/dev/null &&
    mc cp --recursive myminio/$MEDIA_BUCKET/ /export/
  "
tar -czf "$MEDIA_TMP_PATH" -C "$MEDIA_EXPORT_DIR" .

echo "[3/4] Uploading backups to MinIO bucket '${BACKUP_BUCKET}'..."
docker run --rm \
  --network "$NETWORK" \
  -e MC_CONFIG_DIR=/tmp/.mc \
  -v "${DB_TMP_PATH}:/tmp/${DB_BACKUP_FILE}:ro" \
  -v "${MEDIA_TMP_PATH}:/tmp/${MEDIA_BACKUP_FILE}:ro" \
  --entrypoint /bin/sh \
  bitnamilegacy/minio-client:latest -c "
    mc alias set myminio http://minio:9000 '$MINIO_USER' '$MINIO_PASS' >/dev/null &&
    mc mb --ignore-existing myminio/$BACKUP_BUCKET &&
    mc cp /tmp/$DB_BACKUP_FILE myminio/$BACKUP_BUCKET/$DB_BACKUP_FILE &&
    mc cp /tmp/$MEDIA_BACKUP_FILE myminio/$BACKUP_BUCKET/$MEDIA_BACKUP_FILE &&
    mc ls myminio/$BACKUP_BUCKET/$DB_BACKUP_FILE myminio/$BACKUP_BUCKET/$MEDIA_BACKUP_FILE
  "

echo "[4/4] Cleaning up temporary files..."
echo "Done! Backups stored in MinIO at:"
echo "  - ${BACKUP_BUCKET}/${DB_BACKUP_FILE}"
echo "  - ${BACKUP_BUCKET}/${MEDIA_BACKUP_FILE}"
