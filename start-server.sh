#!/bin/bash

# Teachable Machine Web App Server Startup Script

PORT=8000

# Check if port is available
if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo "Port $PORT is already in use. Trying port 8001..."
    PORT=8001
fi

echo "=========================================="
echo "Teachable Machine Web App"
echo "=========================================="
echo ""
echo "Starting server on http://localhost:$PORT"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""
echo "Features:"
echo "  ✨ Live webcam classification"
echo "  📷 Image upload support"
echo "  🔄 Real-time predictions"
echo ""
echo "=========================================="
echo ""

# Try to use Python3 first, fallback to Python
if command -v python3 &> /dev/null; then
    echo "Using Python 3..."
    cd "$(dirname "$0")"
    python3 -m http.server $PORT
elif command -v python &> /dev/null; then
    echo "Using Python 2..."
    cd "$(dirname "$0")"
    python -m SimpleHTTPServer $PORT
else
    echo "Error: Python is not installed"
    echo "Please install Python or use Node.js: npm install -g http-server"
    exit 1
fi
