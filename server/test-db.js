import pool from './db.js';

async function testConnection() {
    try {
        console.log("Testing connection...");
        const client = await pool.connect();
        console.log("Connected successfully to:", pool.options.database || process.env.DB_NAME);

        const res = await client.query("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'");
        console.log("Tables found:", res.rows.map(r => r.table_name));

        client.release();
    } catch (err) {
        console.error("Connection failed:", err.message);
    } finally {
        await pool.end();
    }
}

testConnection();
