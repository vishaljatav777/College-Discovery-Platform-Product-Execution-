import { Request, Response } from 'express';
import pool from '../db/connection';

// Get all colleges with search and filters
export async function getColleges(req: Request, res: Response) {
  try {
    const { search, location, fees_max, page = 1, limit = 10 } = req.query;
    const offset = ((page as number) - 1) * (limit as number);

    let query = 'SELECT * FROM colleges WHERE 1=1';
    const params: any[] = [];

    if (search) {
      query += ` AND name ILIKE $${params.length + 1}`;
      params.push(`%${search}%`);
    }

    if (location) {
      query += ` AND location = $${params.length + 1}`;
      params.push(location);
    }

    if (fees_max) {
      query += ` AND fees <= $${params.length + 1}`;
      params.push(parseFloat(fees_max as string));
    }

    query += ` ORDER BY rating DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(limit);
    params.push(offset);

    const result = await pool.query(query, params);
    
    // Get total count
    let countQuery = 'SELECT COUNT(*) FROM colleges WHERE 1=1';
    const countParams: any[] = [];
    
    if (search) {
      countQuery += ` AND name ILIKE $${countParams.length + 1}`;
      countParams.push(`%${search}%`);
    }
    if (location) {
      countQuery += ` AND location = $${countParams.length + 1}`;
      countParams.push(location);
    }
    if (fees_max) {
      countQuery += ` AND fees <= $${countParams.length + 1}`;
      countParams.push(parseFloat(fees_max as string));
    }

    const countResult = await pool.query(countQuery, countParams);
    const total = parseInt(countResult.rows[0].count);

    res.json({
      colleges: result.rows,
      pagination: {
        page: page,
        limit: limit,
        total: total,
        pages: Math.ceil(total / (limit as number))
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch colleges' });
  }
}

// Get college by ID
export async function getCollegeById(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM colleges WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'College not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch college' });
  }
}

// Get available locations and fee ranges
export async function getFilters(req: Request, res: Response) {
  try {
    const locationsResult = await pool.query('SELECT DISTINCT location FROM colleges ORDER BY location');
    const feesResult = await pool.query('SELECT MIN(fees) as min_fees, MAX(fees) as max_fees FROM colleges');

    res.json({
      locations: locationsResult.rows.map(r => r.location),
      fees: {
        min: parseFloat(feesResult.rows[0].min_fees),
        max: parseFloat(feesResult.rows[0].max_fees)
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch filters' });
  }
}
