# 🚀 STARTUP GUIDE - How to Start the Services

## ❌ Problem You're Seeing

```
This site can't be reached
localhost refused to connect.
ERR_CONNECTION_REFUSED
```

**Reason:** The services are not running. You need to start **3 services** in order.

---

## ✅ Solution: Start Services in 3 Steps

### Step 0: Start PostgreSQL (if not already running)
```bash
brew services start postgresql@14
```

---

### Step 1️⃣ Start Python gRPC Server (Port 50051)

**Open Terminal 1 and run:**

```bash
cd /Users/shakti/Documents/Numini-assignment-shakti

# Option A: Using the startup script
bash START_1_PYTHON_SERVER.sh

# Option B: Manual command
source .venv/bin/activate
cd neighborhood-library-service/backend
python server/main.py
```

**✅ Wait for this message:**
```
gRPC server is running on port 50051...
```

**⚠️ Keep this terminal open** - Don't close it!

---

### Step 2️⃣ Start Node.js API Gateway (Port 3000)

**Open a NEW Terminal 2 and run:**

```bash
cd /Users/shakti/Documents/Numini-assignment-shakti

# Option A: Using the startup script
bash START_2_NODE_GATEWAY.sh

# Option B: Manual command
cd neighborhood-library-service/gateway
node app.js
```

**✅ Wait for this message:**
```
API Gateway is running on http://localhost:3000
```

**⚠️ Keep this terminal open** - Don't close it!

---

### Step 3️⃣ Start React Frontend (Port 3001)

**Open a NEW Terminal 3 and run:**

```bash
cd /Users/shakti/Documents/Numini-assignment-shakti

# Option A: Using the startup script
bash START_3_REACT_FRONTEND.sh

# Option B: Manual command
cd neighborhood-library-service/frontend
NODE_OPTIONS=--openssl-legacy-provider npm start
```

**✅ Browser will open automatically at:**
```
http://localhost:3001
```

---

## 🎯 Expected Output

### Terminal 1 (Python Server)
```
gRPC server is running on port 50051...
```

### Terminal 2 (Node Gateway)
```
API Gateway is running on http://localhost:3000
```

### Terminal 3 (React Frontend)
```
Compiled successfully!

Local:            http://localhost:3001
On Your Network:  http://192.x.x.x:3001
```
Browser opens automatically ↑

---

## 📊 Service Diagram

```
Terminal 1: Python gRPC Server (Port 50051)
                    ↓
Terminal 2: Node.js Express Gateway (Port 3000) 
                    ↓
Terminal 3: React Frontend (Port 3001) ← OPEN IN BROWSER
                    ↓
PostgreSQL Database (Port 5432)
```

---

## ✅ Verify Services Are Running

In a 4th terminal, run:

```bash
# Check all ports
lsof -i :50051  # Should show python process
lsof -i :3000   # Should show node process
lsof -i :3001   # Should show node process
```

---

## 🧪 Test the Service

1. **Open browser:** http://localhost:3001
2. **Look for:** "📚 Neighborhood Library Service" header
3. **Fill form:** Enter a book title and author
4. **Click:** "Create Book" button
5. **Expect:** ✅ Green success message with book title

---

## ❌ Troubleshooting

### "Address already in use"
```bash
# Kill the process using that port
lsof -ti:50051 | xargs kill -9   # For port 50051
lsof -ti:3000 | xargs kill -9    # For port 3000
lsof -ti:3001 | xargs kill -9    # For port 3001

# Then restart the service
```

### "Port 50051 not responding"
- Make sure Terminal 1 (Python server) is running
- Check that you see "gRPC server is running on port 50051..."

### "Port 3000 not responding"
- Make sure Terminal 2 (Node gateway) is running
- Check that Terminal 1 is still running
- Check that Python gRPC server is accessible

### "Browser shows blank page"
- Check browser console (F12) for errors
- Make sure Terminal 3 shows "Compiled successfully!"
- Verify all 3 services are running
- Clear browser cache and reload

### Python virtual environment not found
```bash
cd /Users/shakti/Documents/Numini-assignment-shakti
source .venv/bin/activate  # Activate venv first
python -c "import sys; print(sys.executable)"
```

### Node modules not installed
```bash
cd neighborhood-library-service/gateway
npm install

cd ../frontend
npm install
```

---

## 📋 Complete Checklist

Before you access http://localhost:3001:

- [ ] Terminal 1: Python server running (see "gRPC server is running...")
- [ ] Terminal 2: Node gateway running (see "API Gateway is running...")
- [ ] Terminal 3: React frontend compiled (see "Compiled successfully!")
- [ ] PostgreSQL service started
- [ ] All 3 terminals are still open (don't close them)
- [ ] No error messages in any terminal

---

## 🎉 Once Everything Works

You should see:

**At http://localhost:3001:**
- Header: "📚 Neighborhood Library Service"
- 3 sections: List Books, Create Book, Borrow Book
- Professional gradient purple background
- Forms with input fields

**Try creating a book:**
1. Enter book title (e.g., "The Great Gatsby")
2. Enter author (e.g., "F. Scott Fitzgerald")  
3. Enter ISBN (e.g., "978-0-7432-7356-5")
4. Click "Create Book"
5. See green ✅ success message

---

## 💡 Quick Reference

| Service | Port | Command | Terminal |
|---------|------|---------|----------|
| Python gRPC | 50051 | `bash START_1_PYTHON_SERVER.sh` | 1 |
| Node Gateway | 3000 | `bash START_2_NODE_GATEWAY.sh` | 2 |
| React Frontend | 3001 | `bash START_3_REACT_FRONTEND.sh` | 3 |
| PostgreSQL | 5432 | `brew services start postgresql@14` | - |

---

## ⚠️ Important Notes

1. **Start in order:** Python → Node → React
2. **Keep terminals open:** Don't close them while testing
3. **Check for errors:** Read terminal output carefully
4. **Browser opens automatically:** For React (Terminal 3)
5. **Ctrl+C to stop:** Press Ctrl+C in each terminal to stop the service

---

## 🆘 Still Having Issues?

Run this diagnostic script:

```bash
# Check all services
echo "=== PostgreSQL ==="
psql -U library_user -d library -c "\dt" 2>&1 | head -5

echo ""
echo "=== Python Server ==="
lsof -i :50051 | grep -q LISTEN && echo "✅ Running" || echo "❌ Not running"

echo ""
echo "=== Node Gateway ==="
lsof -i :3000 | grep -q LISTEN && echo "✅ Running" || echo "❌ Not running"

echo ""
echo "=== React Frontend ==="
lsof -i :3001 | grep -q LISTEN && echo "✅ Running" || echo "❌ Not running"
```

---

**Need help?** Check the other documentation files:
- `README.md` - Main documentation
- `QUICK_START.md` - Quick setup guide
- `PROJECT_STATUS.md` - Detailed status

---

*Last Updated: January 11, 2026*
