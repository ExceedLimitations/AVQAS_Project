import pool from './db.js';

async function listUsers() {
    try {
        const client = await pool.connect();
        const res = await client.query("SELECT id, username, role FROM users");
        console.log("Users in DB:", res.rows);
        client.release();
    } catch (err) {
        console.error("Query failed:", err.message);
    } finally {
        await pool.end();
    }
}

listUsers();
