import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import initializeDatabase from './db/init';
import seedDatabase from './db/seed';
import collegeRoutes from './routes/collegeRoutes';
import comparisonRoutes from './routes/comparisonRoutes';
import predictorRoutes from './routes/predictorRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database on startup
async function startServer() {
  try {
    await initializeDatabase();
    await seedDatabase();
    console.log('✅ Database ready');
  } catch (error) {
    console.error('❌ Database startup error:', error);
  }

  // Routes
  app.use('/api/colleges', collegeRoutes);
  app.use('/api/comparisons', comparisonRoutes);
  app.use('/api/predictor', predictorRoutes);

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

startServer();

export default app;
