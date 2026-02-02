import { readFileSync } from 'fs';
import { join } from 'path';
import pool from './index';

async function migrate() {
  console.log('Running migrations...');
  
  const migrationPath = join(__dirname, '../../scripts/migrate.sql');
  const sql = readFileSync(migrationPath, 'utf8');
  
  try {
    await pool.query(sql);
    console.log('Migrations completed successfully');
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
  
  // Also run seed if tables are empty
  const { rows } = await pool.query('SELECT COUNT(*) FROM vcs');
  if (parseInt(rows[0].count) === 0) {
    console.log('Seeding database...');
    const seedPath = join(__dirname, '../../scripts/seed.sql');
    const seedSql = readFileSync(seedPath, 'utf8');
    await pool.query(seedSql);
    console.log('Seeding completed');
  }
  
  await pool.end();
}

migrate();
