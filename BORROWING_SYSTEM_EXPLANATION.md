# 📚 Neighborhood Library Service - Borrowing System Explanation

## Overview
The Borrowing System tracks which members borrow which books from the library. It creates a record of every borrowing event, including when books were borrowed and when they were returned.

---

## How the "Borrow Book" Feature Works

### 1. **User Interface (Frontend)**
```
Input Fields:
├── Member ID * (required)
│   └── The unique ID of the member borrowing the book
├── Book ID * (required)
│   └── The unique ID of the book being borrowed
└── Button: "📕 Borrow Book"
    └── Submits the borrowing request
```

### 2. **Step-by-Step Flow**

```
User fills form:
├── Member ID: 1
├── Book ID: 1
└── Clicks "📕 Borrow Book"
    │
    ↓
Frontend (React) sends POST request:
└── POST /api/borrow
    └── Data: { member_id: 1, book_id: 1 }
        │
        ↓
API Gateway (Node.js) receives request:
└── Routes to gRPC service
    └── Calls: client.borrowBook({ member_id: 1, book_id: 1 })
        │
        ↓
Python gRPC Server executes:
└── BorrowBook() method
    └── INSERT INTO borrow_records (member_id, book_id)
        │   VALUES (1, 1)
        │
        ↓
Database (PostgreSQL) creates record:
└── borrow_records table
    └── id: 1
    ├── member_id: 1
    ├── book_id: 1
    ├── borrowed_at: (current timestamp)
    └── returned_at: NULL (not yet returned)
        │
        ↓
Response returns to Frontend:
└── Success message: "✅ Book borrowed successfully! (ID: 1)"
    └── Shows borrow record ID
```

---

## Database Schema

### `borrow_records` Table
```sql
CREATE TABLE borrow_records (
    id SERIAL PRIMARY KEY,              -- Unique borrow record ID
    book_id INTEGER NOT NULL,           -- Reference to book
    member_id INTEGER NOT NULL,         -- Reference to member
    borrowed_at TIMESTAMP,              -- When book was borrowed
    returned_at TIMESTAMP,              -- When book was returned (NULL if not returned)
    
    -- Foreign Keys
    FOREIGN KEY (book_id) REFERENCES books(id),
    FOREIGN KEY (member_id) REFERENCES members(id)
);
```

---

## Key Components

### A. Frontend Component (`BorrowBook.js`)
```javascript
✅ Collects Member ID and Book ID from user
✅ Validates both fields are filled
✅ Sends POST request to /api/borrow
✅ Shows success/error message
✅ Clears form on success
```

**Example:**
```
Member ID: 1
Book ID: 1
Status: "✅ Book borrowed successfully! (ID: 1)"
```

### B. API Gateway Route (`gateway/routes/borrow.js`)
```javascript
POST /api/borrow
├── Receives: { member_id: 1, book_id: 1 }
├── Calls gRPC: client.borrowBook(request)
└── Returns: { id, member_id, book_id, borrow_date, return_date }
```

### C. gRPC Service (`library_service.py`)
```python
def BorrowBook(request, context):
    # 1. Get member_id and book_id from request
    # 2. Insert into borrow_records table
    # 3. Return the created borrow record
    # 4. Database automatically sets borrowed_at timestamp
```

### D. Database Operation
```sql
INSERT INTO borrow_records (member_id, book_id) 
VALUES (1, 1) 
RETURNING id, borrowed_at;
```

---

## Current Implementation Status

### ✅ What Works
- Creating borrow records
- Recording member ID and book ID
- Automatic timestamp for borrowed_at
- Foreign key validation (member must exist, book must exist)
- Returns borrow record ID

### ⚠️ What Could Be Added
- Return Book functionality (update returned_at)
- List borrowed books for a member
- Track active borrowings (where returned_at IS NULL)
- Availability status (mark books as unavailable while borrowed)
- Borrowing limits and due dates
- Fine system for late returns

---

## API Endpoints

### Create Member
```bash
POST /api/members
{
    "name": "Shakti Kumar",
    "contact_info": "shakti@example.com"
}

Response:
{
    "id": 1,
    "name": "Shakti Kumar",
    "contact_info": "shakti@example.com"
}
```

### List Books
```bash
GET /api/books

Response:
{
    "books": [
        {
            "id": 1,
            "title": "SHakti -GENAI",
            "author": "Shakti",
            "isbn": "ISBN"
        },
        {
            "id": 2,
            "title": "Ravi -Java",
            "author": "Ravi",
            "isbn": "ISBN ravi"
        }
    ]
}
```

### Borrow a Book
```bash
POST /api/borrow
{
    "member_id": 1,
    "book_id": 1
}

Response:
{
    "id": 1,
    "member_id": 1,
    "book_id": 1,
    "borrow_date": "2026-01-11 10:30:45",
    "return_date": ""
}
```

### List Borrowed Books by Member
```bash
GET /api/borrow/1

Response:
[
    {
        "id": 1,
        "member_id": 1,
        "book_id": 1,
        "borrow_date": "2026-01-11 10:30:45",
        "return_date": ""
    }
]
```

---

## How to Test

### Step 1: Create a Member
```bash
curl -X POST http://localhost:3000/api/members \
  -H "Content-Type: application/json" \
  -d '{"name": "Shakti Kumar", "contact_info": "shakti@example.com"}'
```
Response: Member ID = 1

### Step 2: Check Available Books
```bash
curl http://localhost:3000/api/books
```
Response: See all books (e.g., Book ID = 1)

### Step 3: Borrow a Book
```bash
curl -X POST http://localhost:3000/api/borrow \
  -H "Content-Type: application/json" \
  -d '{"member_id": 1, "book_id": 1}'
```
Response: Borrow record created

### Step 4: Check Borrowed Books
```bash
curl http://localhost:3000/api/borrow/1
```
Response: List of borrowed books for Member ID 1

### Step 5: Verify in Database
```bash
psql -U library_user -d library -c "SELECT * FROM borrow_records;"
```
Result: See the new borrow record

---

## Database View

### Members Table
```
id | name         | contact_info
---|------------- |------------------
 1 | Shakti Kumar | shakti@example.com
 2 | Ravi Singh   | ravi@example.com
```

### Books Table
```
id | title         | author  | isbn
---|---------------|---------|-------
 1 | SHakti -GENAI | Shakti  | ISBN
 2 | Ravi -Java    | Ravi    | ISBN ravi
```

### Borrow Records Table
```
id | book_id | member_id | borrowed_at         | returned_at
---|---------|-----------|---------------------|----------------
 1 |    1    |     1     | 2026-01-11 10:30:45 | NULL (Active)
 2 |    2    |     2     | 2026-01-11 10:35:20 | 2026-01-11 14:00:00 (Returned)
```

---

## In the UI (http://localhost:3001)

### Borrow Book Section
```
┌─────────────────────────────────┐
│  📕 Borrowing                   │
├─────────────────────────────────┤
│                                 │
│  Member ID *                    │
│  [1_________________]           │
│                                 │
│  Book ID *                      │
│  [1_________________]           │
│                                 │
│  [📕 Borrow Book]               │
│                                 │
│  ✅ Book borrowed successfully! │
│     (ID: 1)                     │
│                                 │
└─────────────────────────────────┘
```

---

## Error Cases Handled

1. **Missing Member ID**
   - Error: "Please fill in all required fields."

2. **Missing Book ID**
   - Error: "Please fill in all required fields."

3. **Invalid Member ID**
   - Error: "Foreign key violation: Member does not exist"

4. **Invalid Book ID**
   - Error: "Foreign key violation: Book does not exist"

5. **gRPC Service Down**
   - Error: "Failed to connect to gRPC server"

6. **Database Error**
   - Error: "Failed to borrow book: [error details]"

---

## Architecture Layers

```
┌─────────────────────────────┐
│   React UI (Port 3001)      │
│   - BorrowBook.js           │
│   - Form validation         │
│   - Show success/error      │
└────────────┬────────────────┘
             │ POST /api/borrow
             ↓
┌─────────────────────────────┐
│  Express Gateway (Port 3000)│
│  - routes/borrow.js         │
│  - Route handling           │
│  - gRPC client              │
└────────────┬────────────────┘
             │ gRPC call
             ↓
┌─────────────────────────────┐
│  Python gRPC (Port 50051)   │
│  - BorrowBook() method      │
│  - SQL execution            │
└────────────┬────────────────┘
             │ SQL INSERT
             ↓
┌─────────────────────────────┐
│  PostgreSQL Database        │
│  - borrow_records table     │
│  - Foreign key validation   │
│  - Timestamp recording      │
└─────────────────────────────┘
```

---

## Summary

The **Borrow Book** feature allows library members to borrow books. The system:

1. ✅ Collects Member ID and Book ID from the user
2. ✅ Validates that both values are provided
3. ✅ Sends a gRPC request to the Python server
4. ✅ Inserts a record into the borrow_records table
5. ✅ Records the borrowing timestamp automatically
6. ✅ Returns the borrow record ID
7. ✅ Shows a success message to the user
8. ✅ Maintains referential integrity with foreign keys

The system can track all borrowing activity and is ready for features like return book, due dates, and borrowing history.
