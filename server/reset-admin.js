import pool from './db.js';

async function resetAdmin() {
    try {
        const client = await pool.connect();
        // Setting plaintext password which auth.js supports as fallback
        await client.query("UPDATE users SET password = 'admin123' WHERE username = 'admin'");
        console.log("Admin password reset to: admin123");
        client.release();
    } catch (err) {
        console.error("Update failed:", err.message);
    } finally {
        await pool.end();
    }
}

resetAdmin();
