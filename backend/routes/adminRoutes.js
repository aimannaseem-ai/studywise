const express = require('express');
const router = express.Router();
const { getAdminStats, getAllUsers, deleteUser, toggleAdmin } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.get('/stats', protect, admin, getAdminStats);
router.get('/users', protect, admin, getAllUsers);
router.delete('/users/:id', protect, admin, deleteUser);
router.put('/users/:id/toggle-admin', protect, admin, toggleAdmin);

module.exports = router;