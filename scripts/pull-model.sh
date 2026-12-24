#!/usr/bin/env bash
set -euo pipefail

MODEL="${1:-${LLM_MODEL:-qwen2.5:3b}}"
OLLAMA_HOST="${OLLAMA_HOST:-http://localhost:11434}"

echo "Pulling model '${MODEL}' into Ollama at ${OLLAMA_HOST}..."

if docker ps --format '{{.Names}}' 2>/dev/null | grep -q '^owasp-llm-ollama$'; then
  docker exec -it owasp-llm-ollama ollama pull "${MODEL}"
else
  curl -sS "${OLLAMA_HOST}/api/pull" \
    -H "Content-Type: application/json" \
    -d "{\"name\": \"${MODEL}\", \"stream\": false}"
  echo ""
fi

echo "Done! Model '${MODEL}' is ready."
