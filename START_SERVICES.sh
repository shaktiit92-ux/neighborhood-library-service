#!/bin/bash

# Neighborhood Library Service - Complete Startup Script
# This script starts all 3 services in proper order

set -e

PROJECT_ROOT="/Users/shakti/Documents/Numini-assignment-shakti/neighborhood-library-service"
PYTHON_VENV="/Users/shakti/Documents/Numini-assignment-shakti/.venv"

echo "╔════════════════════════════════════════════════════════════╗"
echo "║   NEIGHBORHOOD LIBRARY SERVICE - STARTUP SCRIPT            ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Check if PostgreSQL is running
echo "📊 Checking PostgreSQL..."
if ! brew services list | grep -q "postgresql@14.*started"; then
    echo "⚠️  PostgreSQL not running. Starting..."
    brew services start postgresql@14
    sleep 2
else
    echo "✅ PostgreSQL is running"
fi

echo ""
echo "════════════════════════════════════════════════════════════"
echo ""
echo "🐍 STEP 1: Starting Python gRPC Server"
echo "   Command: cd backend && python server/main.py"
echo "   Port: 50051"
echo ""
echo "⚠️  IMPORTANT: Keep this terminal open"
echo "   Run this in a NEW TERMINAL:"
echo ""
echo "   cd $PROJECT_ROOT/backend"
echo "   source $PYTHON_VENV/bin/activate"
echo "   python server/main.py"
echo ""
echo "   Wait for: 'gRPC server is running on port 50051...'"
echo ""
echo "════════════════════════════════════════════════════════════"
echo ""
echo "🟢 STEP 2: Starting Node.js API Gateway"
echo "   Command: cd gateway && node app.js"
echo "   Port: 3000"
echo ""
echo "⚠️  IMPORTANT: Keep this terminal open"
echo "   Run this in a NEW TERMINAL (after Step 1 starts):"
echo ""
echo "   cd $PROJECT_ROOT/gateway"
echo "   node app.js"
echo ""
echo "   Wait for: 'API Gateway is running on http://localhost:3000'"
echo ""
echo "════════════════════════════════════════════════════════════"
echo ""
echo "⚛️  STEP 3: Starting React Frontend"
echo "   Command: cd frontend && npm start"
echo "   Port: 3001"
echo ""
echo "⚠️  IMPORTANT: Keep this terminal open"
echo "   Run this in a NEW TERMINAL (after Step 2 starts):"
echo ""
echo "   cd $PROJECT_ROOT/frontend"
echo "   npm start"
echo ""
echo "   Browser will open automatically at http://localhost:3001"
echo ""
echo "════════════════════════════════════════════════════════════"
echo ""
echo "✅ SUMMARY OF RUNNING SERVICES:"
echo ""
echo "   1️⃣  Python gRPC Server   → localhost:50051"
echo "   2️⃣  Node.js API Gateway  → http://localhost:3000"
echo "   3️⃣  React Frontend       → http://localhost:3001"
echo ""
echo "════════════════════════════════════════════════════════════"
echo ""
echo "🧪 TEST THE SERVICES:"
echo ""
echo "   1. Open http://localhost:3001 in browser"
echo "   2. Fill in the 'Create Book' form"
echo "   3. You should see success message ✅"
echo ""
echo "════════════════════════════════════════════════════════════"
echo ""
read -p "Press ENTER to continue to Step 1 setup..."
echo ""

# Create terminal 1 startup script
cat > /tmp/start_python_server.sh << 'PYTHON_SCRIPT'
#!/bin/bash
cd /Users/shakti/Documents/Numini-assignment-shakti/neighborhood-library-service/backend
source /Users/shakti/Documents/Numini-assignment-shakti/.venv/bin/activate
echo "🐍 Starting Python gRPC Server..."
echo "Press Ctrl+C to stop"
python server/main.py
PYTHON_SCRIPT

chmod +x /tmp/start_python_server.sh

# Create terminal 2 startup script
cat > /tmp/start_node_gateway.sh << 'NODE_SCRIPT'
#!/bin/bash
cd /Users/shakti/Documents/Numini-assignment-shakti/neighborhood-library-service/gateway
echo "🟢 Starting Node.js API Gateway..."
echo "Press Ctrl+C to stop"
node app.js
NODE_SCRIPT

chmod +x /tmp/start_node_gateway.sh

# Create terminal 3 startup script
cat > /tmp/start_react_frontend.sh << 'REACT_SCRIPT'
#!/bin/bash
cd /Users/shakti/Documents/Numini-assignment-shakti/neighborhood-library-service/frontend
echo "⚛️  Starting React Frontend..."
echo "Browser will open automatically"
echo "Press Ctrl+C to stop"
NODE_OPTIONS=--openssl-legacy-provider npm start
REACT_SCRIPT

chmod +x /tmp/start_react_frontend.sh

echo ""
echo "✅ Setup complete! Now follow the 3 steps:"
echo ""
echo "══════════════════════════════════════════════════════════════"
echo "TERMINAL 1 - Python gRPC Server:"
echo "══════════════════════════════════════════════════════════════"
echo "Run this command:"
echo "/tmp/start_python_server.sh"
echo ""
echo "Wait for output: 'gRPC server is running on port 50051...'"
echo ""
echo "Then open a NEW terminal and continue to TERMINAL 2..."
echo ""
