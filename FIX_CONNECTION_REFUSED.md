# 🔧 FIX: "This site can't be reached" & ERR_CONNECTION_REFUSED

## Problem

You see this error when you try to access http://localhost:3001:

```
This site can't be reached
localhost refused to connect.
Try:
  • Checking the connection
  • Checking the proxy and the firewall
  • Running Windows Network Diagnostics

ERR_CONNECTION_REFUSED
```

---

## Root Cause

**The services are NOT running.** You need to start:
1. Python gRPC Server (Port 50051)
2. Node.js Express Gateway (Port 3000)
3. React Frontend (Port 3001)

All **3 services must be running simultaneously**.

---

## ✅ Quick Fix (30 seconds)

### Step 1: Start Python Server

Open **Terminal 1**:
```bash
cd /Users/shakti/Documents/Numini-assignment-shakti
bash START_1_PYTHON_SERVER.sh
```

Wait for: `gRPC server is running on port 50051...`

### Step 2: Start Node Gateway

Open **Terminal 2**:
```bash
cd /Users/shakti/Documents/Numini-assignment-shakti
bash START_2_NODE_GATEWAY.sh
```

Wait for: `API Gateway is running on http://localhost:3000`

### Step 3: Start React Frontend

Open **Terminal 3**:
```bash
cd /Users/shakti/Documents/Numini-assignment-shakti
bash START_3_REACT_FRONTEND.sh
```

Wait for: `Compiled successfully!`

Browser opens automatically at: **http://localhost:3001**

---

## 🎯 Expected Result

In your browser (http://localhost:3001), you should see:

```
┌─────────────────────────────────────────────────────┐
│  📚 Neighborhood Library Service                    │
│  Manage books, members, and borrowing operations   │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ Books                                               │
│ ┌───────────────────────────────────────────────┐  │
│ │ List Books      │ Create Book                 │  │
│ └───────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ Borrowing                                           │
│ ┌───────────────────────────────────────────────┐  │
│ │ Borrow Book Form                              │  │
│ └───────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

With a beautiful **purple gradient background**.

---

## 📋 Detailed Steps

### Prerequisites

Make sure PostgreSQL is running:
```bash
brew services start postgresql@14
```

### Terminal 1: Python gRPC Server

```bash
# Navigate to project
cd /Users/shakti/Documents/Numini-assignment-shakti

# Run the startup script
bash START_1_PYTHON_SERVER.sh
```

**Manual approach** (if you prefer):
```bash
# Activate Python virtual environment
source .venv/bin/activate

# Go to backend
cd neighborhood-library-service/backend

# Start server
python server/main.py
```

**Watch for this output:**
```
gRPC server is running on port 50051...
```

**✅ Once you see that, move to Terminal 2**
⚠️ **Keep this terminal open!**

---

### Terminal 2: Node.js API Gateway

Open a **NEW** terminal window and run:

```bash
# Navigate to project
cd /Users/shakti/Documents/Numini-assignment-shakti

# Run the startup script
bash START_2_NODE_GATEWAY.sh
```

**Manual approach**:
```bash
# Go to gateway directory
cd neighborhood-library-service/gateway

# Start the gateway
node app.js
```

**Watch for this output:**
```
API Gateway is running on http://localhost:3000
```

**✅ Once you see that, move to Terminal 3**
⚠️ **Keep this terminal open!**

---

### Terminal 3: React Frontend

Open a **THIRD** terminal window and run:

```bash
# Navigate to project
cd /Users/shakti/Documents/Numini-assignment-shakti

# Run the startup script
bash START_3_REACT_FRONTEND.sh
```

**Manual approach**:
```bash
# Go to frontend directory
cd neighborhood-library-service/frontend

# Start React with the legacy OpenSSL flag
NODE_OPTIONS=--openssl-legacy-provider npm start
```

**Watch for this output:**
```
Compiled successfully!

Local:            http://localhost:3001
On Your Network:  http://192.168.x.x:3001
```

**✅ Browser opens automatically!**

---

## 🧪 Verify All Services Are Running

In a **4th terminal**, run:

```bash
echo "Checking services..."
lsof -i :50051 && echo "✅ Python gRPC Server: PORT 50051 OK" || echo "❌ Python gRPC Server: NOT RUNNING"
lsof -i :3000 && echo "✅ Node.js Gateway: PORT 3000 OK" || echo "❌ Node.js Gateway: NOT RUNNING"
lsof -i :3001 && echo "✅ React Frontend: PORT 3001 OK" || echo "❌ React Frontend: NOT RUNNING"
```

**Expected output:**
```
✅ Python gRPC Server: PORT 50051 OK
✅ Node.js Gateway: PORT 3000 OK
✅ React Frontend: PORT 3001 OK
```

---

## 🛠️ Troubleshooting

### Issue: "Address already in use" or "EADDRINUSE"

**Solution:** Kill the process using that port

```bash
# Kill Python server (port 50051)
lsof -ti:50051 | xargs kill -9

# Kill Node gateway (port 3000)
lsof -ti:3000 | xargs kill -9

# Kill React (port 3001)
lsof -ti:3001 | xargs kill -9

# Then start again
```

### Issue: Python module not found error

**Solution:** Activate the virtual environment

```bash
# From project root
source .venv/bin/activate

# Then start the server
cd neighborhood-library-service/backend
python server/main.py
```

### Issue: "Cannot find module" in Node gateway

**Solution:** Install dependencies

```bash
cd neighborhood-library-service/gateway
npm install
```

### Issue: React shows blank page

**Solutions:**
1. Check browser console (Press F12)
2. Make sure Terminal 2 (Node gateway) is running
3. Make sure Terminal 1 (Python server) is running
4. Hard refresh browser: Cmd+Shift+R

### Issue: React shows error "openssl-legacy-provider"

**Solution:** Use the startup script or the correct npm command:

```bash
cd neighborhood-library-service/frontend
NODE_OPTIONS=--openssl-legacy-provider npm start
```

### Issue: "Cannot GET /" error

**This is normal.** The app is a single-page app:
1. Browser shows "/" which doesn't exist as an API route
2. React handles routing internally
3. Just ignore this and navigate to http://localhost:3001

---

## 📊 Architecture Diagram

```
┌────────────────────────────────┐
│  Browser                       │
│  http://localhost:3001         │  ← Terminal 3 (React)
└────────────┬───────────────────┘
             │
             ↓ (React calls)
┌────────────────────────────────┐
│  Express Gateway               │
│  http://localhost:3000         │  ← Terminal 2 (Node)
└────────────┬───────────────────┘
             │
             ↓ (gRPC calls)
┌────────────────────────────────┐
│  Python gRPC Server            │
│  localhost:50051               │  ← Terminal 1 (Python)
└────────────┬───────────────────┘
             │
             ↓ (SQL queries)
┌────────────────────────────────┐
│  PostgreSQL Database           │
│  localhost:5432                │  ← Started with: brew services start postgresql@14
└────────────────────────────────┘
```

---

## ✅ Test the Application

Once all 3 services are running:

1. **Open browser:** http://localhost:3001

2. **Create a book:**
   - Title: "The Great Gatsby"
   - Author: "F. Scott Fitzgerald"
   - ISBN: "978-0-7432-7356-5"
   - Click "Create Book"
   - See ✅ Green success message

3. **Create a member:**
   - Name: "John Doe"
   - Contact: "john@example.com"
   - Click "Create Member"
   - See ✅ Success message

4. **Borrow a book:**
   - Member ID: 1
   - Book ID: 1
   - Click "Borrow Book"
   - See ✅ Success message

---

## 📝 Summary

| Step | What to do | Terminal | Command |
|------|-----------|----------|---------|
| 0 | Start PostgreSQL | Any | `brew services start postgresql@14` |
| 1 | Start Python Server | 1 | `bash START_1_PYTHON_SERVER.sh` |
| 2 | Start Node Gateway | 2 | `bash START_2_NODE_GATEWAY.sh` |
| 3 | Start React Frontend | 3 | `bash START_3_REACT_FRONTEND.sh` |
| 4 | Open browser | Browser | `http://localhost:3001` |

**Keep all 3 terminals open while testing!**

---

## �� Still Not Working?

Check the other documentation:
- `START_HERE.md` - Comprehensive startup guide
- `QUICK_START.md` - Detailed setup steps
- `STARTUP_COMMANDS.txt` - Quick reference
- `README.md` - Full documentation

---

*Problem: ERR_CONNECTION_REFUSED*  
*Solution: Start all 3 services*  
*Result: Everything works! ✅*

---

**Date:** January 11, 2026  
**Project:** Neighborhood Library Service
