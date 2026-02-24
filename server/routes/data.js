import express from 'express';
import pool from '../db.js';

const router = express.Router();

// Middleware to verify token (simplified for demo)
const authenticate = (req, res, next) => {
    // Ideally verify JWT here, for now assuming valid if reached
    next();
};

// Get All Users
router.get('/users', async (req, res) => {
    try {
        const result = await pool.query('SELECT id, username, name, role, email, created_at FROM users ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch users' });
    }
});

// Get Records
router.get('/records', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM records ORDER BY timestamp DESC');
        res.json(result.rows.map(row => ({
            ...row,
            totalPellets: row.total_pellets, // Mapping back to frontend camelCase
            avgSize: row.avg_size,
            minSize: row.min_size,
            maxSize: row.max_size
        })));
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch records' });
    }
});

// Create Record
router.post('/records', async (req, res) => {
    const { operator, totalPellets, avgSize, minSize, maxSize, location, status, duration } = req.body;
    try {
        const result = await pool.query(
            'INSERT INTO records (operator, total_pellets, avg_size, min_size, max_size, location, status, duration) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
            [operator, totalPellets, avgSize, minSize, maxSize, location, status, duration]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create record' });
    }
});



export default router;
