#!/bin/sh
set -eu

MINIO_ALIAS="local"
MINIO_URL="http://minio:9000"

echo "Waiting for MinIO to accept admin commands..."
until mc alias set "$MINIO_ALIAS" "$MINIO_URL" "$MINIO_ROOT_USER" "$MINIO_ROOT_PASSWORD" >/dev/null 2>&1
do
  sleep 2
done

echo "Ensuring bucket exists: $MINIO_BUCKET"
mc mb --ignore-existing "$MINIO_ALIAS/$MINIO_BUCKET"

echo "Ensuring bucket download policy is public: $MINIO_BUCKET"
mc anonymous set download "$MINIO_ALIAS/$MINIO_BUCKET"

echo "MinIO bucket bootstrap complete."
