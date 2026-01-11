#!/bin/bash

# Start Node.js API Gateway
# Usage: run ./start_node_gateway.sh

PROJECT_ROOT="/Users/shakti/Documents/Numini-assignment-shakti/neighborhood-library-service"

echo "╔════════════════════════════════════════════════════════════╗"
echo "║    NODE.JS API GATEWAY STARTUP                            ║"
echo "║    Port: 3000                                             ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""
echo "⚠️  Make sure Python gRPC Server is running on port 50051"
echo ""

echo "Starting Express API Gateway..."
echo "⚠️  Press Ctrl+C to stop the gateway"
echo ""

cd "$PROJECT_ROOT/gateway"
node app.js
