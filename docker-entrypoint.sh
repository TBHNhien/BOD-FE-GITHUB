#!/bin/sh
set -e

cat > /app/public/env-config.js << EOF
window.__ENV__ = {
    NEXT_PUBLIC_API_URL: "${NEXT_PUBLIC_API_URL:-}",
    NEXT_PUBLIC_APP_URL: "${NEXT_PUBLIC_APP_URL:-}",
    NEXT_PUBLIC_VIETMAP_KEY: "${NEXT_PUBLIC_VIETMAP_KEY:-}",
};
EOF

echo "Runtime config written"

exec node /app/server.js