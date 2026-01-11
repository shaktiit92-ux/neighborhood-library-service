# 🚀 DEPLOYMENT GUIDE

Complete guide to deploy the Neighborhood Library Service to production.

---

## 📋 Deployment Options

### Option 1: Docker + Heroku (Recommended - Simplest)
### Option 2: Separate Cloud Services (More Control)
### Option 3: Self-Hosted (Full Control)

---

## ✅ OPTION 1: Docker + Heroku (RECOMMENDED)

### Prerequisites
- Heroku account (free at https://heroku.com)
- Git installed
- Docker installed (optional for local testing)

### Step 1: Prepare Code

```bash
cd /Users/shakti/Documents/Numini-assignment-shakti

# Initialize git if not done
git init
git add .
git commit -m "🚀 Neighborhood Library Service - Production Ready"
```

### Step 2: Install Heroku CLI

**macOS:**
```bash
brew tap heroku/brew && brew install heroku
```

**Linux:**
```bash
curl https://cli-assets.heroku.com/install.sh | sh
```

**Windows:**
Download from https://cli-assets.heroku.com/heroku-x64.exe

### Step 3: Login to Heroku

```bash
heroku login
# Opens browser for authentication
```

### Step 4: Create Heroku App

```bash
heroku create neighborhood-library-service
# Or use your own name if this is taken
```

### Step 5: Add PostgreSQL Database

```bash
heroku addons:create heroku-postgresql:hobby-dev -a neighborhood-library-service
# Gets you a free PostgreSQL database!
```

### Step 6: Deploy Code

```bash
git push heroku main
# Heroku reads Procfile and docker-compose.yml
# Automatically builds and deploys!
```

### Step 7: Initialize Database

```bash
heroku run "python neighborhood-library-service/setup/init_db.py" -a neighborhood-library-service
# Creates tables and schema
```

### Step 8: View Your App

```bash
heroku open -a neighborhood-library-service
# Opens your app in browser!
```

### Get Your URLs

```bash
heroku info -a neighborhood-library-service

# You'll see:
# Web URL: https://neighborhood-library-service.herokuapp.com
# Database: postgresql://user:password@host:port/dbname
```

---

## 🎨 OPTION 2A: Separate Services (More Control)

### Backend: Deploy Python gRPC to Railway

1. Go to https://railway.app
2. Sign up with GitHub
3. Create New Project
4. Select "Deploy from GitHub repo"
5. Choose your repository
6. Add PostgreSQL addon
7. Railway automatically detects Python and deploys!

**Get URLs:**
```
Backend: https://your-app.railway.app
Database: postgresql://...
```

### API Gateway: Deploy Node.js to Render

1. Go to https://render.com
2. Click "New +"
3. Select "Web Service"
4. Connect GitHub
5. Set:
   - Build Command: `cd neighborhood-library-service/gateway && npm install`
   - Start Command: `node app.js`
   - Environment: `GRPC_SERVER_URL=your-railway-backend:50051`

**Get URL:**
```
API Gateway: https://your-gateway.onrender.com
```

### Frontend: Deploy React to Vercel

1. Go to https://vercel.com
2. Click "Add New..."
3. Select "Project"
4. Import GitHub repo
5. Select root directory: `neighborhood-library-service/frontend`
6. Set Environment Variable:
   ```
   REACT_APP_API_URL=https://your-gateway.onrender.com
   ```
7. Click Deploy!

**Get URL:**
```
Frontend: https://neighborhood-library-service.vercel.app
```

---

## 💻 OPTION 3: Self-Hosted (VPS/Server)

### Requirements
- VPS (DigitalOcean, Linode, AWS EC2, etc.)
- Ubuntu 20.04 or newer
- SSH access

### Setup Commands

```bash
# SSH into your server
ssh root@your_server_ip

# Update system
apt update && apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Clone repository
git clone https://github.com/YOUR_USERNAME/neighborhood-library-service.git
cd neighborhood-library-service

# Start services
docker-compose up -d

# Verify
docker-compose ps
```

### Get URLs
```
Frontend: http://your_server_ip:3001
API: http://your_server_ip:3000
Database: localhost:5432
```

---

## 🔧 Environment Variables

### Production Variables

Create `.env` file in project root:

```env
# Database
DATABASE_URL=postgresql://user:password@host:port/library
DB_NAME=library
DB_USER=library_user
DB_PASSWORD=your_secure_password
DB_HOST=your_database_host

# Python Backend
FLASK_ENV=production
DEBUG=False
GRPC_PORT=50051

# Node.js Gateway
NODE_ENV=production
API_PORT=3000
GRPC_SERVER_URL=localhost:50051

# React Frontend
REACT_APP_ENV=production
REACT_APP_API_URL=https://your-api-url.com
```

---

## 📊 Deployment Checklist

```
✅ Code Preparation
  - [ ] All code committed to Git
  - [ ] .gitignore set up correctly
  - [ ] No sensitive data in code

✅ Database Setup
  - [ ] PostgreSQL instance created
  - [ ] Database initialized with schema
  - [ ] Backup strategy in place

✅ Backend Deployment
  - [ ] Python dependencies in requirements.txt
  - [ ] gRPC server builds successfully
  - [ ] Environment variables configured

✅ API Gateway Deployment
  - [ ] Node.js dependencies in package.json
  - [ ] Connected to gRPC backend
  - [ ] Error handling configured

✅ Frontend Deployment
  - [ ] React build succeeds
  - [ ] API URL environment variable set
  - [ ] CSS and assets load correctly

✅ Testing
  - [ ] Can access frontend URL
  - [ ] Can create books
  - [ ] Can create members
  - [ ] Can borrow books
  - [ ] Database persists data

✅ Monitoring
  - [ ] Error logs accessible
  - [ ] Database backups enabled
  - [ ] Uptime monitoring configured
```

---

## 🔐 Security Checklist

```
✅ Database Security
  - [ ] Strong database password
  - [ ] SSL connection enabled
  - [ ] Regular backups
  - [ ] IP whitelist configured

✅ API Security
  - [ ] CORS configured properly
  - [ ] Input validation enabled
  - [ ] Error messages don't leak data
  - [ ] Rate limiting enabled

✅ Code Security
  - [ ] No hardcoded passwords
  - [ ] Environment variables used
  - [ ] Dependencies up to date
  - [ ] SQL injection protected (using ORM)
```

---

## 🚨 Troubleshooting

### Database Connection Error
```bash
# Check DATABASE_URL format
DATABASE_URL=postgresql://user:password@host:port/dbname

# Verify connection
psql $DATABASE_URL -c "SELECT 1"
```

### gRPC Server Won't Start
```bash
# Check if port 50051 is free
lsof -i :50051

# Kill process if needed
kill -9 <PID>
```

### Frontend Shows Blank Page
```bash
# Check browser console (F12)
# Verify REACT_APP_API_URL is set
# Check that API gateway is running
```

### Database Tables Not Created
```bash
# Run initialization manually
python neighborhood-library-service/setup/init_db.py

# Or using SQL
psql -U library_user -d library < neighborhood-library-service/setup/init.sql
```

---

## 📈 Monitoring & Maintenance

### View Logs

**Heroku:**
```bash
heroku logs -a neighborhood-library-service --tail
```

**Docker:**
```bash
docker-compose logs -f
```

### Database Backup

**Heroku:**
```bash
heroku pg:backups:capture -a neighborhood-library-service
heroku pg:backups:download -a neighborhood-library-service
```

### Update Code

```bash
git pull origin main
git push heroku main  # For Heroku
# Or push to your deployment platform
```

---

## 💰 Cost Estimation

### Heroku
- PostgreSQL: Free (hobby-dev)
- Dyno: $7-50/month
- **Total: $7-50/month**

### Railway
- PostgreSQL: Free tier
- Services: $5/month minimum
- **Total: $5/month**

### Vercel (Frontend)
- Free tier available
- Pro: $20/month
- **Total: Free - $20/month**

### Self-Hosted (VPS)
- DigitalOcean Droplet: $4-12/month
- Database: Included
- **Total: $4-12/month**

---

## 🎯 Final URLs

Once deployed, you'll have:

```
🌐 Frontend: https://neighborhood-library-service.vercel.app
📊 API: https://your-api.onrender.com
🗄️ Database: postgresql://host:port/library
📝 GitHub: https://github.com/YOUR_USERNAME/neighborhood-library-service
```

---

## 📞 Support

For deployment issues:
1. Check the logs
2. Verify environment variables
3. Test locally first with `docker-compose up`
4. Check service status pages
5. Open GitHub issue with error details

---

**Deployment Guide Complete! 🚀**

Any questions? Check the troubleshooting section or open an issue on GitHub.
