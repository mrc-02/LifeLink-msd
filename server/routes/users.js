const express = require('express');
const router = express.Router();
const { protect, authorizeRoles } = require('../middleware/auth');
const { getUsers, getUser, updateUser, deleteUser } = require('../controllers/userController');

// Admin: list users
router.get('/', protect, authorizeRoles('admin'), getUsers);

// Get single user (admin or owner)
router.get('/:id', protect, getUser);

// Update user (admin or owner)
router.put('/:id', protect, updateUser);

// Delete user (admin)
router.delete('/:id', protect, authorizeRoles('admin'), deleteUser);

module.exports = router;
