#!/usr/bin/env bash

set -euo pipefail

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ENV_FILE="$PROJECT_ROOT/.env"
COMPOSE_FILE="$PROJECT_ROOT/docker-compose.yml"

cd "$PROJECT_ROOT"

if ! command -v docker >/dev/null 2>&1; then
  echo "Docker is not installed or not available in PATH."
  exit 1
fi

if ! docker info >/dev/null 2>&1; then
  echo "Docker daemon is not running."
  exit 1
fi

if [ ! -f "$ENV_FILE" ]; then
  if [ -f "$PROJECT_ROOT/.env.example" ]; then
    cp "$PROJECT_ROOT/.env.example" "$ENV_FILE"
    echo ".env file not found, created from .env.example."
  else
    echo ".env file not found."
    echo "Create it first, for example:"
    echo "  cp .env.example .env"
    exit 1
  fi
fi

if [ ! -f "$COMPOSE_FILE" ]; then
  echo "docker-compose.yml not found in project root."
  exit 1
fi

set -a
source "$ENV_FILE"
set +a

export PORT="${PORT:-8080}"
export APP_PORT="${APP_PORT:-3000}"

echo "Starting Stock Market API..."
echo "Public API port: ${PORT}"
echo "Internal app port: ${APP_PORT}"
echo

docker compose --env-file "$ENV_FILE" -f "$COMPOSE_FILE" up -d --build
