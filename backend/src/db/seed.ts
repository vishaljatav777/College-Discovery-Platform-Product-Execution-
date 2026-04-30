import pool from './connection';

const collegesData = [
  {
    name: 'Indian Institute of Technology Delhi',
    location: 'Delhi',
    fees: 950000,
    rating: 9.5,
    placement_rate: 98.5,
    courses: ['Computer Science', 'Mechanical Engineering', 'Electrical Engineering', 'Civil Engineering'],
    overview: 'Top-tier engineering institution with excellent placements'
  },
  {
    name: 'Indian Institute of Technology Bombay',
    location: 'Mumbai',
    fees: 950000,
    rating: 9.6,
    placement_rate: 99.2,
    courses: ['Computer Science', 'Electronics', 'Mechanical Engineering', 'Chemical Engineering'],
    overview: 'Consistently ranked among top engineering colleges in India'
  },
  {
    name: 'Delhi Technological University',
    location: 'Delhi',
    fees: 300000,
    rating: 8.2,
    placement_rate: 92.0,
    courses: ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical Engineering'],
    overview: 'Affordable engineering education with good placement record'
  },
  {
    name: 'Manipal Institute of Technology',
    location: 'Karnataka',
    fees: 1200000,
    rating: 8.8,
    placement_rate: 96.5,
    courses: ['Computer Science', 'Mechanical Engineering', 'Civil Engineering', 'Electronics'],
    overview: 'Private engineering college with international collaborations'
  },
  {
    name: 'BITS Pilani',
    location: 'Rajasthan',
    fees: 1450000,
    rating: 9.1,
    placement_rate: 98.0,
    courses: ['Computer Science', 'Electronics', 'Mechanical Engineering', 'Chemical Engineering'],
    overview: 'Premier private engineering university with strong industry connect'
  },
  {
    name: 'VIT University',
    location: 'Tamil Nadu',
    fees: 900000,
    rating: 8.5,
    placement_rate: 94.8,
    courses: ['Computer Science', 'IT', 'Electronics', 'Mechanical Engineering'],
    overview: 'Technology-focused university with modern campus facilities'
  },
  {
    name: 'Nirma University',
    location: 'Gujarat',
    fees: 850000,
    rating: 8.3,
    placement_rate: 93.2,
    courses: ['Computer Science', 'Civil Engineering', 'Mechanical Engineering', 'Electronics'],
    overview: 'Well-established private university in Western India'
  },
  {
    name: 'JSS Academy of Technical Education',
    location: 'Rajasthan',
    fees: 550000,
    rating: 7.9,
    placement_rate: 88.5,
    courses: ['Computer Science', 'Mechanical Engineering', 'Electronics', 'Civil Engineering'],
    overview: 'Affordable private engineering institution with decent placements'
  },
  {
    name: 'National Institute of Technology Rourkela',
    location: 'Odisha',
    fees: 450000,
    rating: 8.6,
    placement_rate: 95.3,
    courses: ['Computer Science', 'Mechanical Engineering', 'Electrical Engineering', 'Civil Engineering'],
    overview: 'Top NIT with excellent faculty and research opportunities'
  },
  {
    name: 'SRM Institute of Science and Technology',
    location: 'Tamil Nadu',
    fees: 950000,
    rating: 8.1,
    placement_rate: 91.0,
    courses: ['Computer Science', 'IT', 'Electronics', 'Mechanical Engineering'],
    overview: 'Multi-campus private university with strong academic programs'
  },
  {
    name: 'Savitribai Phule Pune University (SPCE)',
    location: 'Maharashtra',
    fees: 380000,
    rating: 8.0,
    placement_rate: 89.5,
    courses: ['Computer Engineering', 'Information Technology', 'Electronics', 'Mechanical Engineering'],
    overview: 'Government college in Pune with competitive admission'
  },
  {
    name: 'Anna University',
    location: 'Tamil Nadu',
    fees: 250000,
    rating: 7.8,
    placement_rate: 85.0,
    courses: ['Computer Science', 'Information Technology', 'Electronics', 'Mechanical Engineering'],
    overview: 'Large government university with diverse engineering programs'
  }
];

async function seedDatabase() {
  try {
    // Clear existing data
    await pool.query('DELETE FROM colleges');

    // Insert colleges
    for (const college of collegesData) {
      await pool.query(
        `INSERT INTO colleges (name, location, fees, rating, placement_rate, courses, overview)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [
          college.name,
          college.location,
          college.fees,
          college.rating,
          college.placement_rate,
          college.courses,
          college.overview
        ]
      );
    }

    console.log('✅ Database seeded with college data');
  } catch (error) {
    console.error('❌ Seeding error:', error);
  }
}

export default seedDatabase;
