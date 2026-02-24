import pool from './db.js';

async function migrate() {
    try {
        console.log('Starting migration...');

        await pool.query(`
            ALTER TABLE users 
            ADD COLUMN IF NOT EXISTS profile_picture TEXT;
        `);

        console.log('Migration successful: Added profile_picture to users table.');
    } catch (err) {
        console.error('Migration failed:', err);
    } finally {
        await pool.end();
    }
}

migrate();
