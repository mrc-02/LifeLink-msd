const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

router.get('/', protect, (req, res) => res.json({ message: 'Prescriptions list (not implemented yet)' }));
router.post('/', protect, (req, res) => res.json({ message: 'Create prescription (not implemented yet)' }));
router.get('/:id', protect, (req, res) => res.json({ message: 'Get prescription (not implemented yet)' }));

module.exports = router;
