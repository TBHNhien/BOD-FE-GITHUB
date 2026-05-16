APP_ENV=${APP_ENV:-local}

echo "Using APP_ENV=$APP_ENV"

if [ "$APP_ENV" = "local" ]; then
    cp .env.local .env
elif [ "$APP_ENV" = "dev" ]; then
    cp .env.development .env
elif [ "$APP_ENV" = "production" ]; then
    cp .env.production .env
else
    echo "Invalid APP_ENV: $APP_ENV"
    exit 1
fi