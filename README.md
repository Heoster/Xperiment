# FAILED Xperiment — Always-On Lightpanda Browser on Render

A lightweight, always-on headless browser setup running [Lightpanda](https://lightpanda.io/) inside Docker on **Render** (free tier), kept awake 24/7 using **cron-job.org**.

## How It Works

Render's free Web Services require an open HTTP port and automatically spin down after **15 minutes** of inactivity. To run Lightpanda reliably without paying for an always-on instance:

1. **Docker Container**: Installs Lightpanda using the official install script alongside Node.js.
2. **Startup Script (`start.sh`)**: Launches Lightpanda's CDP server in the background on port `9222`, then starts a lightweight Node.js HTTP server in the foreground on Render's `$PORT`.
3. **Health Check Server (`server.js`)**: Exposes a `/health` endpoint so Render knows the container is alive.
4. **Keep-Alive (`cron-job.org`)**: Pings `/health` every **10 minutes** to prevent the service from sleeping.

## Project Structure

```text
.
├── Dockerfile   # Installs Lightpanda + Node.js and runs start.sh
├── server.js    # HTTP health check server (and optional scraping/CDP API)
├── start.sh     # Starts Lightpanda (9222) and server.js ($PORT)
└── README.md
