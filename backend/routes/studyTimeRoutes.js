const express = require('express');
const router = express.Router();
const { logStudyTime, getStudySessions, getStudyStats } = require('../controllers/studyTimeController');
const { protect } = require('../middleware/authMiddleware');

router.get('/stats', protect, getStudyStats);
router.route('/').get(protect, getStudySessions).post(protect, logStudyTime);

module.exports = router;