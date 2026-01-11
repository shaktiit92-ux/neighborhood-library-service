# 📚 Neighborhood Library Service

A complete full-stack library management system built with **gRPC**, **Python**, **Node.js**, **React**, and **PostgreSQL**.

## 🎯 Features

✅ **Book Management** - Create, read, update books  
✅ **Member Management** - Register and manage library members  
✅ **Borrowing System** - Track who borrowed what and when  
✅ **Real-time Database** - PostgreSQL for persistent storage  
✅ **gRPC Backend** - High-performance Python server  
✅ **REST API** - Express.js gateway for HTTP requests  
✅ **Modern Frontend** - React with beautiful UI  
✅ **Docker Support** - Easy containerization  
✅ **Comprehensive Docs** - Full documentation included  

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    React Frontend                       │
│              (http://localhost:3001)                    │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTP (axios)
                       ↓
┌─────────────────────────────────────────────────────────┐
│              Express.js API Gateway                     │
│              (http://localhost:3000)                    │
└──────────────────────┬──────────────────────────────────┘
                       │ gRPC
                       ↓
┌─────────────────────────────────────────────────────────┐
│           Python gRPC Server                           │
│         (localhost:50051)                               │
└──────────────────────┬──────────────────────────────────┘
                       │ SQL
                       ↓
┌─────────────────────────────────────────────────────────┐
│          PostgreSQL Database                           │
│    (localhost:5432)                                    │
└─────────────────────────────────────────────────────────┘
```

---

## 🚀 Quick Start (Local)

### Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL 14+
- macOS/Linux/Windows with Bash

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/neighborhood-library-service.git
cd neighborhood-library-service
```

2. **Setup Python Virtual Environment**
```bash
python3 -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r neighborhood-library-service/backend/requirements.txt
```

3. **Setup Database**
```bash
# Create database
createdb library

# Create user
createuser library_user

# Run initialization script
psql -U library_user -d library < neighborhood-library-service/setup/init.sql
```

4. **Start Services**

**Option A: Manual Start (3 terminals)**

Terminal 1 - Python gRPC Server:
```bash
cd neighborhood-library-service/backend
source ../../.venv/bin/activate
python server/main.py
```

Terminal 2 - Node.js Gateway:
```bash
cd neighborhood-library-service/gateway
npm install
npm start
```

Terminal 3 - React Frontend:
```bash
cd neighborhood-library-service/frontend
npm install
PORT=3001 npm start
```

**Option B: Automated Start**
```bash
bash RUN_ALL.sh
```

5. **Access Application**
- Frontend: http://localhost:3001
- API Gateway: http://localhost:3000
- gRPC Server: localhost:50051

---

## 📁 Project Structure

```
neighborhood-library-service/
├── backend/
│   ├── grpc/
│   │   ├── library.proto          # Protocol Buffer definitions
│   │   └── generated/             # Generated gRPC code
│   ├── server/
│   │   ├── main.py                # gRPC server entry point
│   │   ├── services/
│   │   │   └── library_service.py # Service implementations
│   │   └── db/
│   │       ├── database.py        # Database connection
│   │       └── models.py          # SQLAlchemy models
│   ├── requirements.txt           # Python dependencies
│   └── Dockerfile                 # Container image
│
├── gateway/
│   ├── app.js                     # Express server
│   ├── routes/
│   │   ├── books.js               # Books endpoints
│   │   ├── members.js             # Members endpoints
│   │   └── borrow.js              # Borrowing endpoints
│   ├── package.json               # Node.js dependencies
│   └── generated/                 # Generated gRPC client code
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js                 # Main component
│   │   ├── App.css                # Styling
│   │   ├── components/
│   │   │   ├── BookList.js        # Display books
│   │   │   ├── CreateBook.js      # Create book form
│   │   │   └── BorrowBook.js      # Borrow book form
│   │   └── index.js
│   ├── package.json               # React dependencies
│   └── Dockerfile
│
├── setup/
│   ├── init.sql                   # Database schema
│   └── Dockerfile                 # Database container
│
├── docker-compose.yml             # Docker orchestration
├── Procfile                       # Heroku deployment
├── runtime.txt                    # Python version
├── .gitignore
├── README.md                      # This file
├── DEPLOYMENT.md                  # Deployment guide
└── package.json                   # Root package.json
```

---

## 🔌 API Endpoints

### Books
- `POST /api/books` - Create book
- `GET /api/books` - List all books
- `PUT /api/books/:id` - Update book

### Members
- `POST /api/members` - Create member
- `GET /api/members` - List all members
- `PUT /api/members/:id` - Update member

### Borrowing
- `POST /api/borrow` - Borrow book
- `POST /api/borrow/return` - Return book
- `GET /api/borrow/:member_id` - List member's borrowed books

---

## 💾 Database Schema

### Books Table
```sql
CREATE TABLE books (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    isbn VARCHAR(20),
    published_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Members Table
```sql
CREATE TABLE members (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    contact_info VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Borrow Records Table
```sql
CREATE TABLE borrow_records (
    id SERIAL PRIMARY KEY,
    book_id INTEGER NOT NULL,
    member_id INTEGER NOT NULL,
    borrowed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    returned_at TIMESTAMP,
    FOREIGN KEY (book_id) REFERENCES books(id),
    FOREIGN KEY (member_id) REFERENCES members(id)
);
```

---

## 🧪 Testing the API

### Create a Member
```bash
curl -X POST http://localhost:3000/api/members \
  -H "Content-Type: application/json" \
  -d '{"name": "Shakti Kumar", "contact_info": "shakti@example.com"}'
```

### List Books
```bash
curl http://localhost:3000/api/books
```

### Create a Book
```bash
curl -X POST http://localhost:3000/api/books \
  -H "Content-Type: application/json" \
  -d '{"title": "The Great Gatsby", "author": "F. Scott Fitzgerald", "isbn": "978-0-7432-7356-5"}'
```

### Borrow a Book
```bash
curl -X POST http://localhost:3000/api/borrow \
  -H "Content-Type: application/json" \
  -d '{"member_id": 1, "book_id": 1}'
```

---

## 🐳 Docker Deployment

### Run with Docker Compose
```bash
docker-compose up -d
```

This will start:
- PostgreSQL database (port 5432)
- Python gRPC server (port 50051)
- Node.js API Gateway (port 3000)
- React frontend (port 3001)

### Access the application
- Frontend: http://localhost:3001
- API: http://localhost:3000

---

## ☁️ Cloud Deployment

### Deploy to Heroku

1. **Install Heroku CLI**
```bash
brew tap heroku/brew && brew install heroku
```

2. **Login to Heroku**
```bash
heroku login
```

3. **Create app**
```bash
heroku create your-app-name
```

4. **Add PostgreSQL**
```bash
heroku addons:create heroku-postgresql:hobby-dev
```

5. **Deploy**
```bash
git push heroku main
```

6. **Get URLs**
```bash
heroku info your-app-name
```

### Deploy Frontend to Vercel

1. Go to https://vercel.com
2. Import GitHub repository
3. Set root directory: `neighborhood-library-service/frontend`
4. Set environment variable: `REACT_APP_API_URL=https://your-heroku-app.herokuapp.com`
5. Deploy!

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

---

## 📊 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | React 17 | UI components |
| **API Gateway** | Express.js | REST API |
| **Backend** | Python + gRPC | Business logic |
| **Database** | PostgreSQL | Data persistence |
| **IPC** | gRPC | Service communication |
| **Build** | Docker | Containerization |
| **Deployment** | Heroku/Vercel | Cloud hosting |

---

## 📚 Documentation

- [DEPLOYMENT.md](DEPLOYMENT.md) - Detailed deployment guide
- [BORROWING_SYSTEM_EXPLANATION.md](BORROWING_SYSTEM_EXPLANATION.md) - Borrowing system details
- [BORROW_BOOK_QUICK_SUMMARY.md](BORROW_BOOK_QUICK_SUMMARY.md) - Quick reference

---

## ✅ Features Implemented

### Book Management
- ✅ Create books with title, author, ISBN
- ✅ List all books
- ✅ Update book information
- ✅ Track book availability

### Member Management
- ✅ Register new members
- ✅ Store member contact information
- ✅ Update member profiles

### Borrowing System
- ✅ Borrow books (create borrow record)
- ✅ Return books (mark as returned)
- ✅ Track borrowed books per member
- ✅ Automatic timestamp recording

### Technical Features
- ✅ gRPC service with 8 RPC methods
- ✅ REST API gateway
- ✅ PostgreSQL with foreign keys
- ✅ Form validation
- ✅ Error handling
- ✅ Success messages

---

## 🔄 Future Enhancements

- [ ] Return book functionality
- [ ] Due date tracking
- [ ] Late fee calculation
- [ ] Borrowing limits
- [ ] Email notifications
- [ ] Book search and filters
- [ ] Member dashboard
- [ ] Borrowing history
- [ ] Availability status
- [ ] Admin panel

---

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Shakti Singh**
- Email: shakti@example.com
- GitHub: [@shakti-github](https://github.com/shakti-github)

---

## 🆘 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

## 📞 Contact

For more information about the project or to discuss potential improvements, feel free to reach out!

---

**Happy Coding! 🚀**

Last Updated: January 11, 2026
