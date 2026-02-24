import express from 'express';
import db from '../db.js';

const router = express.Router();

// Get notifications for a specific user (or all if admin)
// For simplicity, we'll just return all notifications for now, 
// or maybe limit by user_id if passed in query.
router.get('/', async (req, res) => {
    const { user_id } = req.query;
    try {
        let query = 'SELECT * FROM notifications ORDER BY created_at DESC';
        let params = [];

        if (user_id) {
            query = 'SELECT * FROM notifications WHERE user_id = $1 ORDER BY created_at DESC';
            params = [user_id];
        }

        const result = await db.query(query, params);
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Create a notification (internal use or for testing)
router.post('/', async (req, res) => {
    const { user_id, title, message, type } = req.body;
    try {
        const result = await db.query(
            'INSERT INTO notifications (user_id, title, message, type) VALUES ($1, $2, $3, $4) RETURNING *',
            [user_id, title, message, type || 'info']
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

export default router;
