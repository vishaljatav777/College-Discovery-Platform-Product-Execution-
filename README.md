# College Discovery Platform - Full Stack MVP

A production-ready college discovery and comparison platform built with **Next.js**, **Node.js/Express**, and **PostgreSQL**.

## 🎯 Features Implemented

### 1. **College Listing + Search**
- Browse all colleges with beautiful cards
- Search by college name
- Filter by location and max fees
- Pagination (10 colleges per page)
- Quick view key metrics (rating, fees, placement %)

### 2. **College Detail Page**
- Comprehensive college information
- Overview and description
- Courses offered (expandable list)
- Placement statistics & mock data
- Student reviews (mock)
- Link to comparison feature

### 3. **Compare Colleges** ⭐ (HIGH PRIORITY)
- Select 2-3 colleges to compare
- Side-by-side comparison table with:
  - Rating
  - Annual fees
  - Placement rate
  - Location
  - Courses offered
- Visual comparison with color-coded indicators

### 4. **Predictor Tool**
- Input: Entrance exam (JEE, BITSAT, COMEDK) + rank
- Rule-based algorithm suggests suitable colleges
- Results filtered by:
  - Minimum rating (based on rank)
  - Maximum fees (based on exam)
  - Ranked by rating & placement
- Direct links to college details

---

## 🏗️ Tech Stack

| Component | Technology |
|-----------|-----------|
| **Frontend** | Next.js 14, TypeScript, Tailwind CSS, Axios |
| **Backend** | Node.js, Express, TypeScript |
| **Database** | PostgreSQL |
| **Deployment** | Vercel (Frontend) + Railway/Render (Backend) |

---

## 📁 Project Structure

```
college-discovery-platform/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── collegeController.ts
│   │   │   ├── comparisonController.ts
│   │   │   └── predictorController.ts
│   │   ├── routes/
│   │   │   ├── collegeRoutes.ts
│   │   │   ├── comparisonRoutes.ts
│   │   │   └── predictorRoutes.ts
│   │   ├── db/
│   │   │   ├── connection.ts
│   │   │   ├── init.ts
│   │   │   └── seed.ts
│   │   └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx (Home)
│   │   ├── college/[id]/page.tsx (Detail)
│   │   ├── compare/page.tsx (Compare)
│   │   ├── predictor/page.tsx (Predictor)
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── Navbar.tsx
│   │   └── CollegeCard.tsx
│   ├── lib/
│   │   └── api.ts
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   ├── .env.local
│   └── next.config.js
│
└── README.md (this file)
```

---

## 🚀 Local Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 12+
- npm or yarn

### Backend Setup

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```

4. **Update `.env` with your PostgreSQL details:**
   ```
   DATABASE_URL=postgresql://username:password@localhost:5432/college_db
   PORT=5000
   NODE_ENV=development
   ```

5. **Create PostgreSQL database:**
   ```bash
   createdb college_db
   ```

6. **Run the server:**
   ```bash
   npm run dev
   ```

   The backend will initialize the database, run migrations, and seed data automatically.

   ✅ Server running on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend folder:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Update `.env.local` (if needed):**
   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

   ✅ Frontend running on `http://localhost:3000`

---

## 📊 API Endpoints

### Colleges
- `GET /api/colleges` - List colleges with search/filters
- `GET /api/colleges/:id` - Get college details
- `GET /api/colleges/filters` - Get available filters

### Comparisons
- `POST /api/comparisons` - Create comparison
- `GET /api/comparisons?ids=1,2,3` - Get comparison data
- `GET /api/comparisons/all` - Get all comparisons

### Predictor
- `POST /api/predictor/predict` - Predict colleges by rank

---

## 🗄️ Database Schema

### `colleges` table
```sql
CREATE TABLE colleges (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  location VARCHAR(255) NOT NULL,
  fees DECIMAL(10, 2) NOT NULL,
  rating DECIMAL(3, 1) NOT NULL,
  placement_rate DECIMAL(5, 2) NOT NULL,
  courses TEXT[] NOT NULL,
  overview TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

### `comparisons` table
```sql
CREATE TABLE comparisons (
  id SERIAL PRIMARY KEY,
  college_ids INTEGER[] NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

---

## 🌍 Production Deployment

### 1. Deploy Backend (Railway/Render)

#### Using Railway:
1. Push code to GitHub
2. Sign up on [Railway.app](https://railway.app/)
3. Create new project → GitHub repo
4. Add PostgreSQL plugin
5. Set environment variables in Railway dashboard
6. Deploy

#### Using Render:
1. Sign up on [Render.com](https://render.com/)
2. Create new Web Service → GitHub repo
3. Set Build command: `npm install`
4. Set Start command: `npm run build && npm start`
5. Add PostgreSQL database service
6. Set environment variables
7. Deploy

**Backend URL Example:** `https://college-api.railway.app`

### 2. Deploy Frontend (Vercel)

1. Push code to GitHub
2. Sign up on [Vercel.com](https://vercel.com/)
3. Import GitHub repo
4. Set environment variables:
   ```
   NEXT_PUBLIC_API_URL=https://college-api.railway.app
   ```
5. Deploy

**Frontend URL Example:** `https://college-discovery.vercel.app`

---

## 📝 Sample Data

The platform includes 12 sample colleges:
- Indian Institute of Technology Delhi (IIT Delhi)
- Indian Institute of Technology Bombay (IIT Bombay)
- Delhi Technological University (DTU)
- Manipal Institute of Technology
- BITS Pilani
- VIT University
- Nirma University
- JSS Academy
- NIT Rourkela
- SRM Institute
- And more...

Data automatically seeded on first server run.

---

## 🔒 Features & Security

- ✅ CORS enabled for frontend communication
- ✅ Input validation on backend
- ✅ SQL injection prevention with parameterized queries
- ✅ Environment variable management
- ✅ TypeScript for type safety

---

## 📈 Future Enhancements

- [ ] User authentication & saved preferences
- [ ] Reviews & ratings system
- [ ] Advanced filtering (placement, average package)
- [ ] College photos & virtual tours
- [ ] Eligibility eligibility based on cutoffs
- [ ] Mobile app
- [ ] Real-time rankings & updates

---

## 🤝 Contributing

Feel free to fork, modify, and deploy!

---

## 📄 License

MIT License - Free to use and modify

---

## ✉️ Support

For issues or questions, please create an issue in the repository.

Happy College Discovering! 🎓✨
