import express from 'express';
import db from '../db.js';

const router = express.Router();

// Get schedules for a user
router.get('/', async (req, res) => {
    const { user_id } = req.query;
    try {
        let query = 'SELECT * FROM schedules WHERE start_time >= CURRENT_DATE ORDER BY start_time ASC';
        let params = [];

        if (user_id) {
            query = 'SELECT * FROM schedules WHERE user_id = $1 AND start_time >= CURRENT_DATE ORDER BY start_time ASC';
            params = [user_id];
        }

        const result = await db.query(query, params);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Create schedule (simple endpoint for testing/seeding)
router.post('/', async (req, res) => {
    const { user_id, title, start_time, end_time, type } = req.body;
    try {
        const result = await db.query(
            'INSERT INTO schedules (user_id, title, start_time, end_time, type) VALUES ($1, $2, $3, $4, $5) RETURNING *',
            [user_id, title, start_time, end_time, type || 'shift']
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

export default router;
