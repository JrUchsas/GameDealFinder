#!/usr/bin/env sh
set -eu

# Ensure writable Laravel runtime directories exist
mkdir -p \
    storage/framework/cache/data \
    storage/framework/sessions \
    storage/framework/views \
    storage/logs \
    bootstrap/cache

chown -R www-data:www-data storage bootstrap/cache

# Remove any dev Vite hot file if present
rm -f public/hot

# Bind Apache to Render's injected PORT (defaults to 80 locally)
PORT_TO_USE="${PORT:-80}"
sed -ri "s/^Listen [0-9]+/Listen ${PORT_TO_USE}/" /etc/apache2/ports.conf
sed -ri "s/:[0-9]+>/:${PORT_TO_USE}>/" /etc/apache2/sites-available/000-default.conf

# Rebuild Laravel caches with runtime environment variables
php artisan config:clear
php artisan route:clear
php artisan view:clear

if [ -n "${APP_KEY:-}" ]; then
    php artisan config:cache
    php artisan route:cache
    php artisan view:cache
else
    echo "WARNING: APP_KEY is not set; skipping artisan cache warmup." >&2
fi

exec apache2-foreground
