# College Discovery Platform - Quick Start Guide

## 🚀 Start Here!

### 1. Install Dependencies
```bash
# Run setup script (automatic)
# Windows:
setup.bat

# macOS/Linux:
bash setup.sh

# OR Manual setup:
cd backend && npm install
cd ../frontend && npm install
```

### 2. Setup PostgreSQL Database

**Option A: Using PostgreSQL locally**
```bash
# Create database
createdb college_db

# Update backend/.env:
DATABASE_URL=postgresql://postgres:password@localhost:5432/college_db
```

**Option B: Using Railway PostgreSQL (for testing)**
1. Create account on [Railway.app](https://railway.app/)
2. Create PostgreSQL plugin
3. Copy DATABASE_URL to backend/.env

### 3. Start Backend
```bash
cd backend
npm run dev
```
✅ Server runs on `http://localhost:5000`

### 4. Start Frontend
```bash
cd frontend
npm run dev
```
✅ Frontend runs on `http://localhost:3000`

### 5. Open Browser
Navigate to `http://localhost:3000` and start exploring! 🎓

---

## 📱 Features Overview

| Feature | Endpoint | Status |
|---------|----------|--------|
| 🔍 College Listing | `/` | ✅ Working |
| 🏫 College Detail | `/college/[id]` | ✅ Working |
| ⚖️ Compare Colleges | `/compare` | ✅ Working |
| 🧠 Predictor Tool | `/predictor` | ✅ Working |

---

## 🧪 Test Locally

### Test Backend APIs
```bash
# List all colleges
curl http://localhost:5000/api/colleges

# Get college details
curl http://localhost:5000/api/colleges/1

# Predict colleges by rank
curl -X POST http://localhost:5000/api/predictor/predict \
  -H "Content-Type: application/json" \
  -d '{"exam":"JEE","rank":1500}'
```

### Test Frontend Features
1. **Search** - Search for "IIT"
2. **Filter** - Filter by location or fees
3. **Pagination** - Navigate between pages
4. **Compare** - Select 2-3 colleges to compare
5. **Predictor** - Enter exam and rank

---

## 🚀 Deploy to Production

See [DEPLOYMENT.md](./DEPLOYMENT.md) for:
- Railway backend deployment
- Vercel frontend deployment
- Environment variables setup
- Post-deployment testing

---

## 📝 Project Structure

```
college-discovery-platform/
├── backend/              # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── controllers/  # Business logic
│   │   ├── routes/       # API routes
│   │   └── db/           # Database setup & seed
│   ├── package.json
│   └── .env.example
│
├── frontend/             # Next.js + TypeScript + Tailwind
│   ├── app/              # Pages
│   ├── components/       # React components
│   ├── lib/              # Utilities
│   └── package.json
│
├── README.md             # Full documentation
├── DEPLOYMENT.md         # Deployment guide
└── QUICK_START.md        # This file!
```

---

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5000 (backend)
# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux:
lsof -i :5000
kill -9 <PID>

# Then restart backend
```

### Database Connection Error
```bash
# Check PostgreSQL is running
# Update DATABASE_URL in backend/.env
# Ensure database exists: createdb college_db
```

### Frontend not connecting to backend
```bash
# Check NEXT_PUBLIC_API_URL in frontend/.env.local
# Should be: http://localhost:5000/api
# Restart frontend after changes
```

---

## 📞 Need Help?

1. Check [README.md](./README.md) for full documentation
2. Check [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment help
3. Review error logs in terminal
4. Ensure PostgreSQL is running locally

---

## 🎉 You're All Set!

Your College Discovery Platform is ready to use! Start by running:
```bash
cd backend && npm run dev  # Terminal 1
cd frontend && npm run dev # Terminal 2
```

Then open `http://localhost:3000` 🎓✨
