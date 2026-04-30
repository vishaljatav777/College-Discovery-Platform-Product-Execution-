# College Discovery Platform - Deployment Guide

## Quick Start Checklist

### Local Testing
- [ ] Backend running on `http://localhost:5000`
- [ ] Frontend running on `http://localhost:3000`
- [ ] Database populated with college data
- [ ] All features tested locally

### Pre-Deployment
- [ ] GitHub repository created and pushed
- [ ] Environment variables documented
- [ ] Database migrations tested
- [ ] API endpoints tested with Postman/curl

---

## 1️⃣ Deploy Backend

### Option A: Railway (Recommended)

1. Go to [railway.app](https://railway.app/)
2. Sign up with GitHub
3. Create new project
4. Select "Deploy from GitHub repo"
5. Choose your repo
6. Railway will auto-detect Node.js
7. Add PostgreSQL service
8. Set environment variables:
   ```
   DATABASE_URL=<auto-set by Railway>
   PORT=3000
   NODE_ENV=production
   ```
9. Deploy button will appear
10. Backend URL: `https://<project>-production.up.railway.app`

### Option B: Render

1. Go to [render.com](https://render.com/)
2. Sign up with GitHub
3. Create "New +" → "Web Service"
4. Select your GitHub repo
5. Set configuration:
   - Name: `college-api`
   - Build: `npm install && npm run build`
   - Start: `npm start`
6. Add PostgreSQL database
7. Copy DATABASE_URL from PostgreSQL service
8. Deploy
9. Backend URL: `https://college-api.onrender.com`

---

## 2️⃣ Deploy Frontend

### Deploy on Vercel

1. Go to [vercel.com](https://vercel.com/)
2. Sign in with GitHub
3. Click "Add New..." → "Project"
4. Select your repository
5. Project settings:
   - Framework: "Next.js"
   - Root directory: "frontend" (if monorepo)
6. Environment variables:
   ```
   NEXT_PUBLIC_API_URL=https://college-api-production.up.railway.app
   ```
7. Click "Deploy"
8. Frontend URL: `https://college-discovery.vercel.app`

### Alternative: Deploy on Netlify

1. Go to [netlify.com](https://netlify.com/)
2. Connect GitHub
3. Select repository
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Add environment variable
6. Deploy

---

## 3️⃣ Post-Deployment Tests

### Test Backend APIs
```bash
# Test health check
curl https://college-api.onrender.com/api/health

# Test colleges endpoint
curl https://college-api.onrender.com/api/colleges

# Test filters
curl https://college-api.onrender.com/api/colleges/filters

# Test predictor
curl -X POST https://college-api.onrender.com/api/predictor/predict \
  -H "Content-Type: application/json" \
  -d '{"exam":"JEE","rank":1500}'
```

### Test Frontend
1. Open `https://college-discovery.vercel.app`
2. Test home page & search
3. Test compare feature
4. Test predictor tool
5. Click through college details

---

## 🔑 Important Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://user:pass@host:5432/college_db
PORT=3000
NODE_ENV=production
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=https://your-backend-url/api
```

---

## 📊 Monitoring & Logs

### Railway
- Logs available in Railway dashboard
- Automatic SSL certificates
- Deployments tracked in history

### Render
- Logs in "Logs" tab
- Redeploy from dashboard
- Automatic scaling available

### Vercel
- Logs in deployment details
- Analytics available
- Real-time monitoring

---

## 🚨 Troubleshooting

### "Connection refused" error
- Check backend URL in `.env`
- Ensure backend is deployed
- Check CORS settings

### "404 Not Found" API responses
- Verify API endpoint paths
- Check backend is running
- Review PostgreSQL connection

### Database migration failed
- Check DATABASE_URL format
- Ensure PostgreSQL service is running
- Run migrations manually if needed

### Frontend not loading
- Check NEXT_PUBLIC_API_URL
- Clear browser cache
- Check Vercel deployment logs

---

## 📈 Performance Tips

1. **Backend Optimization**
   - Add database indexing on frequently searched columns
   - Implement caching (Redis)
   - Add rate limiting

2. **Frontend Optimization**
   - Enable image optimization
   - Implement code splitting
   - Use Next.js Image component

3. **Database Optimization**
   - Create indexes on `name`, `location`
   - Archive old comparison data
   - Regular backups

---

## 🔄 CI/CD (Optional)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        run: npm run deploy
```

---

## 📞 Support

For deployment issues:
1. Check the respective platform docs
2. Review logs carefully
3. Test locally first
4. Create issue with error details

---

Good luck with your deployment! 🚀
