import express from 'express';
import db from '../db.js';

const router = express.Router();

// Get all locations
router.get('/', async (req, res) => {
    try {
        const result = await db.query('SELECT * FROM locations ORDER BY created_at DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Add a new location
router.post('/', async (req, res) => {
    const { name, address, capacity, manager } = req.body;
    try {
        const result = await db.query(
            'INSERT INTO locations (name, address, capacity, manager) VALUES ($1, $2, $3, $4) RETURNING *',
            [name, address, capacity, manager]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete a location
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM locations WHERE id = $1', [req.params.id]);
        res.json({ message: 'Location deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
});

export default router;
