#!/bin/bash

# Start Python gRPC Server
# Usage: source this or run ./start_python.sh

PROJECT_ROOT="/Users/shakti/Documents/Numini-assignment-shakti/neighborhood-library-service"
PYTHON_VENV="/Users/shakti/Documents/Numini-assignment-shakti/.venv"

echo "╔════════════════════════════════════════════════════════════╗"
echo "║    PYTHON gRPC SERVER STARTUP                             ║"
echo "║    Port: 50051                                            ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""
echo "Activating Python virtual environment..."
source "$PYTHON_VENV/bin/activate"
echo "✅ Virtual environment activated"
echo ""

echo "Starting gRPC server..."
echo "⚠️  Press Ctrl+C to stop the server"
echo ""

cd "$PROJECT_ROOT/backend"
python server/main.py
