const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.get('/', protect, (req, res) => res.json({ message: 'Appointments list (not implemented yet)' }));
router.post('/', protect, (req, res) => res.json({ message: 'Create appointment (not implemented yet)' }));
router.get('/:id', protect, (req, res) => res.json({ message: 'Get appointment (not implemented yet)' }));

module.exports = router;
