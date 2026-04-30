import pool from './connection';

async function initializeDatabase() {
  try {
    // Create colleges table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS colleges (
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
    `);

    // Create comparisons table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS comparisons (
        id SERIAL PRIMARY KEY,
        college_ids INTEGER[] NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('✅ Database initialized successfully');
  } catch (error) {
    console.error('❌ Database initialization error:', error);
  }
}

export default initializeDatabase;
