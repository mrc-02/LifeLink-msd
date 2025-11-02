const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.get('/', protect, (req, res) => res.json({ message: 'Invoices list (not implemented yet)' }));
router.post('/', protect, (req, res) => res.json({ message: 'Create invoice (not implemented yet)' }));
router.get('/:id', protect, (req, res) => res.json({ message: 'Get invoice (not implemented yet)' }));

module.exports = router;
