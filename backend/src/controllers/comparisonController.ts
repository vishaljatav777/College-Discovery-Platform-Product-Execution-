import { Request, Response } from 'express';
import pool from '../db/connection';

// Create comparison
export async function createComparison(req: Request, res: Response) {
  try {
    const { collegeIds } = req.body;

    if (!Array.isArray(collegeIds) || collegeIds.length < 2 || collegeIds.length > 3) {
      return res.status(400).json({ error: 'Select 2-3 colleges to compare' });
    }

    const result = await pool.query(
      'INSERT INTO comparisons (college_ids) VALUES ($1) RETURNING id, college_ids, created_at',
      [collegeIds]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create comparison' });
  }
}

// Get comparison data
export async function getComparison(req: Request, res: Response) {
  try {
    const { ids } = req.query;
    
    if (!ids) {
      return res.status(400).json({ error: 'College IDs required' });
    }

    const collegeIds = (ids as string).split(',').map(id => parseInt(id));
    
    const result = await pool.query(
      'SELECT id, name, location, fees, rating, placement_rate, courses, overview FROM colleges WHERE id = ANY($1)',
      [collegeIds]
    );

    res.json({
      colleges: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch comparison data' });
  }
}

// Get all comparisons (for analytics)
export async function getAllComparisons(req: Request, res: Response) {
  try {
    const result = await pool.query(
      'SELECT id, college_ids, created_at FROM comparisons ORDER BY created_at DESC LIMIT 50'
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch comparisons' });
  }
}
