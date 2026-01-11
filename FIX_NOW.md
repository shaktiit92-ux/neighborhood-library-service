# 🚀 ONE COMMAND TO FIX EVERYTHING

## ❌ Problem You're Seeing
```
This site can't be reached
localhost refused to connect
ERR_CONNECTION_REFUSED
```

---

## ✅ SOLUTION - ONE COMMAND

### Run this single command:

```bash
cd /Users/shakti/Documents/Numini-assignment-shakti && bash RUN_ALL.sh
```

**That's it!** This single command will:
1. ✅ Start PostgreSQL database
2. ✅ Start Python gRPC Server (Port 50051)
3. ✅ Start Node.js API Gateway (Port 3000)
4. ✅ Start React Frontend (Port 3001)
5. ✅ Open browser automatically

---

## 📊 What Happens

When you run the command, you'll see:

```
╔════════════════════════════════════════════════════════════╗
║  🚀 NEIGHBORHOOD LIBRARY SERVICE - AUTO STARTUP            ║
╚════════════════════════════════════════════════════════════╝

⏳ Checking PostgreSQL...
✅ PostgreSQL is running

⏳ Clearing ports 50051, 3000, 3001...
✅ Ports cleared

⏳ Starting Python gRPC Server (Port 50051)...
✅ Python gRPC Server started

⏳ Starting Node.js API Gateway (Port 3000)...
✅ Node.js Gateway started

⏳ Starting React Frontend (Port 3001)...
✅ React Frontend started

🎉 ALL SERVICES STARTED!

📊 SERVICE STATUS:
  🐍 Python gRPC Server: http://localhost:50051
  🟢 Node.js Gateway:    http://localhost:3000
  ⚛️  React Frontend:     http://localhost:3001

🌐 OPENING BROWSER IN 3 SECONDS...

✅ EVERYTHING IS READY!
```

Browser opens automatically to: **http://localhost:3001**

---

## 🎯 What You Should See

In your browser at http://localhost:3001:

```
╔─────────────────────────────────────────────────╗
│  📚 Neighborhood Library Service                │
│  Manage books, members, and borrowing           │
╚─────────────────────────────────────────────────╝

Books Section
├─ List Books (shows empty initially)
└─ Create Book Form
   ├─ Title input
   ├─ Author input
   ├─ ISBN input
   └─ Create Book button

Borrowing Section
└─ Borrow Book Form
   ├─ Member ID input
   ├─ Book ID input
   └─ Borrow Book button
```

With a beautiful **purple gradient background**.

---

## 🧪 Test It Works

1. **Fill the Create Book form:**
   - Title: "The Great Gatsby"
   - Author: "F. Scott Fitzgerald"
   - ISBN: "978-0-7432-7356-5"

2. **Click "Create Book"**

3. **Expect:** Green ✅ success message

4. **See:** Book appears in the List Books section

---

## 📋 View Logs (if you want to see what's happening)

In a new terminal window:

```bash
# See Python server logs
tail -f /tmp/python_server.log

# See Node.js gateway logs (in a new terminal)
tail -f /tmp/node_gateway.log

# See React frontend logs (in a new terminal)
tail -f /tmp/react_frontend.log
```

---

## 🛑 Stop Everything

Press `Ctrl+C` in the terminal where you ran the script.

Or in another terminal, run:
```bash
pkill -f "python server/main.py"
pkill -f "node app.js"
pkill -f "npm start"
```

---

## 🆘 If It Still Doesn't Work

1. **Make sure PostgreSQL is running:**
   ```bash
   brew services start postgresql@14
   ```

2. **Kill any stuck processes:**
   ```bash
   lsof -ti:50051 | xargs kill -9
   lsof -ti:3000 | xargs kill -9
   lsof -ti:3001 | xargs kill -9
   ```

3. **Try the command again:**
   ```bash
   bash RUN_ALL.sh
   ```

---

## 🎉 Done!

Everything should work now. Browser opens automatically to the application!

**Key URLs:**
- 🌐 Frontend: http://localhost:3001
- 🔗 API Gateway: http://localhost:3000
- 🐍 gRPC Server: localhost:50051
- 📊 Database: localhost:5432

---

*Problem: ERR_CONNECTION_REFUSED*  
*Solution: Run one command*  
*Result: Everything works!* ✅

