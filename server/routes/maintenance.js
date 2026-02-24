import express from 'express';
import db from '../db.js';

const router = express.Router();

// Get requests for a specific user (or all if admin - simplified for now)
router.get('/', async (req, res) => {
    const { user_id } = req.query;
    try {
        let query = 'SELECT * FROM maintenance_requests ORDER BY created_at DESC';
        let params = [];

        if (user_id) {
            query = 'SELECT * FROM maintenance_requests WHERE user_id = $1 ORDER BY created_at DESC';
            params = [user_id];
        }

        const result = await db.query(query, params);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Create a request
router.post('/', async (req, res) => {
    const { user_id, title, description, priority } = req.body;
    try {
        const result = await db.query(
            'INSERT INTO maintenance_requests (user_id, title, description, priority) VALUES ($1, $2, $3, $4) RETURNING *',
            [user_id, title, description, priority || 'medium']
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

export default router;
