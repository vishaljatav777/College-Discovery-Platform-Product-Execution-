import { Request, Response } from 'express';
import pool from '../db/connection';

// Predictor: Suggest colleges based on rank
export async function predictColleges(req: Request, res: Response) {
  try {
    const { exam, rank } = req.body;

    if (!exam || !rank) {
      return res.status(400).json({ error: 'Exam and rank are required' });
    }

    // Simple rule-based logic:
    // JEE Main: Rank < 1000 -> Top colleges, 1000-5000 -> Good colleges, etc.
    let minRating = 7.0;
    let maxFees = 1500000;

    if (exam.toUpperCase() === 'JEE') {
      if (rank < 500) {
        minRating = 9.2;
      } else if (rank < 2000) {
        minRating = 8.8;
      } else if (rank < 5000) {
        minRating = 8.3;
      } else if (rank < 10000) {
        minRating = 7.8;
      } else if (rank < 20000) {
        minRating = 7.3;
      } else {
        minRating = 6.8;
        maxFees = 900000;
      }
    } else if (exam.toUpperCase() === 'BITSAT') {
      minRating = 8.5;
      maxFees = 1500000;
    } else if (exam.toUpperCase() === 'COMEDK') {
      minRating = 7.8;
      maxFees = 1200000;
    }

    const result = await pool.query(
      `SELECT id, name, location, fees, rating, placement_rate, courses 
       FROM colleges 
       WHERE rating >= $1 AND fees <= $2
       ORDER BY rating DESC, placement_rate DESC
       LIMIT 5`,
      [minRating, maxFees]
    );

    res.json({
      exam,
      rank,
      suggested_colleges: result.rows,
      message: `Colleges suitable for ${exam} rank ${rank}`
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to predict colleges' });
  }
}
