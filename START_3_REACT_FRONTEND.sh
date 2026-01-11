#!/bin/bash

# Start React Frontend
# Usage: run ./start_react_frontend.sh

PROJECT_ROOT="/Users/shakti/Documents/Numini-assignment-shakti/neighborhood-library-service"

echo "╔════════════════════════════════════════════════════════════╗"
echo "║    REACT FRONTEND STARTUP                                 ║"
echo "║    Port: 3001                                             ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""
echo "⚠️  Make sure Python Server (50051) and Node Gateway (3000)"
echo "    are both running before starting the frontend!"
echo ""

echo "Starting React development server..."
echo "⚠️  Press Ctrl+C to stop the server"
echo "    Browser will open automatically at http://localhost:3001"
echo ""

cd "$PROJECT_ROOT/frontend"
NODE_OPTIONS=--openssl-legacy-provider npm start
