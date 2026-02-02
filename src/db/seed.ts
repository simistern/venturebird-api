import { readFileSync } from 'fs';
import { join } from 'path';
import pool from './index';

async function seed() {
  console.log('Seeding database...');
  
  const seedPath = join(__dirname, '../../scripts/seed.sql');
  const sql = readFileSync(seedPath, 'utf8');
  
  try {
    await pool.query(sql);
    console.log('Seeding completed successfully');
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
  
  await pool.end();
}

seed();
