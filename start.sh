#!/bin/bash
set -e

# Default URL to open on startup (can be overridden in Render env vars)
DEFAULT_URL="${DEFAULT_URL:-https://www.google.com}"

# Start Lightpanda CDP server in the background
lightpanda serve --host 127.0.0.1 --port 9222 &

# Give Lightpanda a moment to boot, then load the default URL
sleep 2
lightpanda fetch "$DEFAULT_URL" > /dev/null 2>&1 || true
echo "Loaded default URL: $DEFAULT_URL"

# Start the HTTP health check server on Render's $PORT
node server.js
