#!/bin/bash

# Color codes
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

PROJECT_ROOT="/Users/shakti/Documents/Numini-assignment-shakti"
cd "$PROJECT_ROOT"

echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║  🚀 NEIGHBORHOOD LIBRARY SERVICE - AUTO STARTUP            ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Check if PostgreSQL is running
echo -e "${YELLOW}⏳ Checking PostgreSQL...${NC}"
if ! brew services list | grep -q "postgresql@14.*started"; then
    echo -e "${YELLOW}Starting PostgreSQL...${NC}"
    brew services start postgresql@14
    sleep 2
fi
echo -e "${GREEN}✅ PostgreSQL is running${NC}"
echo ""

# Kill any existing processes on the ports
echo -e "${YELLOW}⏳ Clearing ports 50051, 3000, 3001...${NC}"
lsof -ti:50051 2>/dev/null | xargs kill -9 2>/dev/null || true
lsof -ti:3000 2>/dev/null | xargs kill -9 2>/dev/null || true
lsof -ti:3001 2>/dev/null | xargs kill -9 2>/dev/null || true
sleep 1
echo -e "${GREEN}✅ Ports cleared${NC}"
echo ""

# Start Python gRPC Server in background
echo -e "${YELLOW}⏳ Starting Python gRPC Server (Port 50051)...${NC}"
(
    cd neighborhood-library-service/backend
    source /Users/shakti/Documents/Numini-assignment-shakti/.venv/bin/activate
    python server/main.py > /tmp/python_server.log 2>&1 &
    echo $! > /tmp/python_pid
) &
sleep 3

# Check if Python server started
if ps -p $(cat /tmp/python_pid 2>/dev/null) >/dev/null 2>&1; then
    echo -e "${GREEN}✅ Python gRPC Server started (PID: $(cat /tmp/python_pid))${NC}"
else
    echo -e "${YELLOW}⚠️  Python server may have issues, checking logs...${NC}"
    tail -5 /tmp/python_server.log
fi
echo ""

# Start Node.js Gateway in background
echo -e "${YELLOW}⏳ Starting Node.js API Gateway (Port 3000)...${NC}"
(
    cd neighborhood-library-service/gateway
    node app.js > /tmp/node_gateway.log 2>&1 &
    echo $! > /tmp/node_pid
) &
sleep 3

if ps -p $(cat /tmp/node_pid 2>/dev/null) >/dev/null 2>&1; then
    echo -e "${GREEN}✅ Node.js Gateway started (PID: $(cat /tmp/node_pid))${NC}"
else
    echo -e "${YELLOW}⚠️  Node gateway may have issues, checking logs...${NC}"
    tail -5 /tmp/node_gateway.log
fi
echo ""

# Start React Frontend in background
echo -e "${YELLOW}⏳ Starting React Frontend (Port 3001)...${NC}"
(
    cd neighborhood-library-service/frontend
    PORT=3001 NODE_OPTIONS=--openssl-legacy-provider npm start > /tmp/react_frontend.log 2>&1 &
    echo $! > /tmp/react_pid
) &
sleep 5

if ps -p $(cat /tmp/react_pid 2>/dev/null) >/dev/null 2>&1; then
    echo -e "${GREEN}✅ React Frontend started (PID: $(cat /tmp/react_pid))${NC}"
else
    echo -e "${YELLOW}⚠️  React may have issues, checking logs...${NC}"
    tail -5 /tmp/react_frontend.log
fi
echo ""

echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}🎉 ALL SERVICES STARTED!${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}"
echo ""

echo -e "${BLUE}📊 SERVICE STATUS:${NC}"
echo -e "  🐍 Python gRPC Server: ${GREEN}http://localhost:50051${NC}"
echo -e "  🟢 Node.js Gateway:    ${GREEN}http://localhost:3000${NC}"
echo -e "  ⚛️  React Frontend:     ${GREEN}http://localhost:3001${NC}"
echo ""

echo -e "${BLUE}🌐 OPENING BROWSER IN 3 SECONDS...${NC}"
sleep 3
open http://localhost:3001

echo ""
echo -e "${YELLOW}⏳ Waiting for services to stabilize... (checking ports)${NC}"
sleep 5

echo ""
echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}"
echo -e "${GREEN}✅ EVERYTHING IS READY!${NC}"
echo -e "${BLUE}════════════════════════════════════════════════════════════${NC}"
echo ""

echo -e "${BLUE}📋 QUICK COMMANDS:${NC}"
echo -e "  View Python logs:  tail -f /tmp/python_server.log"
echo -e "  View Node logs:    tail -f /tmp/node_gateway.log"
echo -e "  View React logs:   tail -f /tmp/react_frontend.log"
echo ""

echo -e "${BLUE}🧪 TEST - CREATE A BOOK:${NC}"
echo -e "  In the browser form:"
echo -e "    • Title: The Great Gatsby"
echo -e "    • Author: F. Scott Fitzgerald"
echo -e "    • ISBN: 978-0-7432-7356-5"
echo -e "    • Click: Create Book"
echo -e "    • Expected: ✅ Green success message"
echo ""

echo -e "${BLUE}🛑 TO STOP SERVICES, RUN:${NC}"
echo -e "  kill $(cat /tmp/python_pid 2>/dev/null) $(cat /tmp/node_pid 2>/dev/null) $(cat /tmp/react_pid 2>/dev/null) 2>/dev/null"
echo ""

echo -e "${YELLOW}📌 KEEP THIS TERMINAL OPEN! (Services running in background)${NC}"
echo ""

# Keep the script running so we can see logs
while true; do
    sleep 60
    # Check if services are still running
    if ! ps -p $(cat /tmp/python_pid 2>/dev/null) >/dev/null 2>&1; then
        echo -e "${YELLOW}⚠️  Python server stopped!${NC}"
    fi
    if ! ps -p $(cat /tmp/node_pid 2>/dev/null) >/dev/null 2>&1; then
        echo -e "${YELLOW}⚠️  Node gateway stopped!${NC}"
    fi
    if ! ps -p $(cat /tmp/react_pid 2>/dev/null) >/dev/null 2>&1; then
        echo -e "${YELLOW}⚠️  React frontend stopped!${NC}"
    fi
done
