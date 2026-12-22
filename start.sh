#!/bin/bash
set -e

lightpanda serve --host 127.0.0.1 --port 9222 &
sleep 1
node server.js
