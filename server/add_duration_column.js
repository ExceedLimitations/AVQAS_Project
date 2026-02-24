import 'dotenv/config';
import pool from './db.js';

async function migrate() {
    try {
        console.log("Adding duration column to records table...");
        await pool.query("ALTER TABLE records ADD COLUMN IF NOT EXISTS duration INTEGER DEFAULT 0");
        console.log("Column added successfully.");
    } catch (err) {
        console.error("Migration failed:", err.message);
    } finally {
        await pool.end();
    }
}

migrate();
