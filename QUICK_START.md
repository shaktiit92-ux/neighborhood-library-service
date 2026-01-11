# Quick Start & Testing Guide

## 🚀 Quick Start (5 minutes)

### 1. Start PostgreSQL
```bash
brew services start postgresql@14
```

### 2. Initialize Database (One-time only)
```bash
psql -U library_user -d library -f neighborhood-library-service/setup/init.sql
```

### 3. Start Python gRPC Server
```bash
cd neighborhood-library-service/backend
source ../.venv/bin/activate  # or your venv path
python server/main.py
```
✅ Watch for: `"gRPC server is running on port 50051..."`

### 4. Start Node.js Gateway (New Terminal)
```bash
cd neighborhood-library-service/gateway
npm install  # First time only
node app.js
```
✅ Watch for: `"API Gateway is running on http://localhost:3000"`

### 5. Start React Frontend (New Terminal)
```bash
cd neighborhood-library-service/frontend
npm install  # First time only
NODE_OPTIONS=--openssl-legacy-provider npm start
```
✅ Browser opens to: `http://localhost:3001`

---

## ✅ Testing All Components

### Test 1: Create a Book (via cURL)
```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "978-0-7432-7356-5"
  }'
```
**Expected Response:**
```json
{
  "book": {
    "id": 1,
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "isbn": "978-0-7432-7356-5"
  }
}
```

### Test 2: Create a Member
```bash
curl -X POST http://localhost:3000/api/members \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "contact_info": "john@example.com"
  }'
```
**Expected Response:**
```json
{
  "member": {
    "id": 1,
    "name": "John Doe",
    "contact_info": "john@example.com"
  }
}
```

### Test 3: Borrow a Book
```bash
curl -X POST http://localhost:3000/api/borrow \
  -H "Content-Type: application/json" \
  -d '{
    "member_id": 1,
    "book_id": 1
  }'
```
**Expected Response:**
```json
{
  "borrowing": {
    "id": 1,
    "member_id": 1,
    "book_id": 1,
    "borrow_date": "2026-01-11 10:30:45.123456"
  }
}
```

### Test 4: List Books (via Frontend)
1. Open http://localhost:3001
2. You should see the "List Books" section showing the book you created
3. If empty, click refresh or wait a moment

### Test 5: Create Book via Frontend
1. Fill in Book Title, Author, ISBN
2. Click "Create Book"
3. You should see a ✅ success message
4. Book should appear in the List Books section

### Test 6: Borrow Book via Frontend
1. Enter Member ID (e.g., 1)
2. Enter Book ID (e.g., 1)
3. Click "Borrow Book"
4. You should see a ✅ success message

---

## 🔍 Verify Database

### Check All Tables
```bash
psql -U library_user -d library -c "\dt"
```
**Should show:**
```
         List of relations
 Schema |      Name      | Type  | Owner
--------+----------------+-------+--------------
 public | borrow_records | table | library_user
 public | books          | table | library_user
 public | members        | table | library_user
(3 rows)
```

### Check Books Table
```bash
psql -U library_user -d library -c "SELECT * FROM books;"
```

### Check Members Table
```bash
psql -U library_user -d library -c "SELECT * FROM members;"
```

### Check Borrow Records
```bash
psql -U library_user -d library -c "SELECT * FROM borrow_records;"
```

---

## 🛑 Stopping Services

### Stop All Services
```bash
# In each terminal, press Ctrl+C to stop the service

# Optionally stop PostgreSQL
brew services stop postgresql@14
```

---

## 🐛 Troubleshooting

### Issue: "Cannot connect to gRPC server"
- ✅ Ensure Python server is running on port 50051
- ✅ Check: `lsof -i :50051`

### Issue: "API Gateway not responding"
- ✅ Ensure Node gateway is running on port 3000
- ✅ Check: `lsof -i :3000`

### Issue: "Frontend shows blank"
- ✅ Check browser console for errors
- ✅ Verify gateway is running
- ✅ Try: `npm install` in frontend directory

### Issue: "Database connection error"
- ✅ Check PostgreSQL is running: `brew services list`
- ✅ Verify credentials: user=`library_user`, password=`password`
- ✅ Check database exists: `psql -U library_user -l | grep library`

### Issue: "Proto file not found"
- ✅ Regenerate proto files:
  ```bash
  cd backend
  python -m grpc_tools.protoc -I grpc \
      --python_out=grpc/generated \
      --grpc_python_out=grpc/generated \
      grpc/library.proto
  ```

---

## 📊 API Endpoints Reference

| Method | Endpoint | Purpose | Payload |
|--------|----------|---------|---------|
| POST | `/api/books` | Create book | `{title, author, isbn}` |
| GET | `/api/books` | List books | - |
| PUT | `/api/books/:id` | Update book | `{title, author, isbn}` |
| POST | `/api/members` | Create member | `{name, contact_info}` |
| GET | `/api/members` | List members | - |
| PUT | `/api/members/:id` | Update member | `{name, contact_info}` |
| POST | `/api/borrow` | Borrow book | `{member_id, book_id}` |
| POST | `/api/borrow/return` | Return book | `{borrowing_id}` |
| GET | `/api/borrow/:member_id` | List borrows | - |

---

## 🎯 Frontend Components

### 1. Book List
- **Location:** Top-left of page
- **Function:** Displays all books in database
- **API Call:** GET `/api/books`

### 2. Create Book Form
- **Location:** Top-right of page
- **Function:** Create new book
- **API Call:** POST `/api/books`
- **Fields:** Title*, Author*, ISBN (optional)

### 3. Borrow Book Form
- **Location:** Bottom of page
- **Function:** Record book borrowing
- **API Call:** POST `/api/borrow`
- **Fields:** Member ID*, Book ID*

---

## 📝 Example Test Sequence

1. **Create Book:**
   ```bash
   curl -X POST http://localhost:3000/api/books \
     -H "Content-Type: application/json" \
     -d '{"title":"1984","author":"George Orwell","isbn":"978-0451524935"}'
   ```
   Note the returned `book.id` (should be 1)

2. **Create Member:**
   ```bash
   curl -X POST http://localhost:3000/api/members \
     -H "Content-Type: application/json" \
     -d '{"name":"Jane Smith","contact_info":"jane@example.com"}'
   ```
   Note the returned `member.id` (should be 1)

3. **Borrow Book:**
   ```bash
   curl -X POST http://localhost:3000/api/borrow \
     -H "Content-Type: application/json" \
     -d '{"member_id":1,"book_id":1}'
   ```
   Should return a borrowing record with id

4. **Check Database:**
   ```bash
   psql -U library_user -d library -c "SELECT * FROM borrow_records;"
   ```
   Should show the borrowing record

5. **View in Frontend:**
   - Go to http://localhost:3001
   - See book in "List Books"
   - See success messages in create/borrow sections

---

## ✨ Success Indicators

✅ **Python Server:**
- Starts without errors
- Prints: `gRPC server is running on port 50051...`

✅ **Node Gateway:**
- Starts without errors
- Prints: `API Gateway is running on http://localhost:3000`

✅ **React Frontend:**
- Opens in browser at http://localhost:3001
- Shows header "📚 Neighborhood Library Service"
- Shows three sections: List Books, Create Book, Borrow Book

✅ **API Calls:**
- POST requests return 201/200 status with response data
- GET requests return 200 status with data arrays
- Error messages are descriptive

✅ **Database:**
- `\dt` shows 3 tables: books, members, borrow_records
- Data appears after creating/borrowing

---

## 🎓 Architecture Summary

```
User Browser (http://localhost:3001)
        ↓
React Frontend (Port 3001)
        ↓ HTTP/JSON
Express Gateway (Port 3000)
        ↓ gRPC Protocol
Python gRPC Server (Port 50051)
        ↓ SQL
PostgreSQL Database (Port 5432)
```

All three services must run simultaneously for full functionality.

---

*Last Updated: January 11, 2026*
*All tests verified and working ✅*
