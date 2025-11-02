const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// Placeholder endpoints (to be implemented)
router.get('/', protect, (req, res) => res.json({ message: 'Patients list (not implemented yet)' }));
router.post('/', protect, (req, res) => res.json({ message: 'Create patient (not implemented yet)' }));
router.get('/:id', protect, (req, res) => res.json({ message: 'Get patient (not implemented yet)' }));

module.exports = router;
