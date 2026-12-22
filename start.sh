#!/bin/bash
set -e

# Start Lightpanda CDP server on port 9222
lightpanda serve --host 127.0.0.1 --port 9222 &

# Start the HTTP health check server on Render's $PORT
node server.js
