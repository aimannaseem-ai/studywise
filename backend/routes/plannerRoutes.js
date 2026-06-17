const express = require('express');
const router = express.Router();
const { getPlannerByDate, savePlanner, getWeeklyPlanner } = require('../controllers/plannerController');
const { protect } = require('../middleware/authMiddleware');

router.get('/weekly', protect, getWeeklyPlanner);
router.get('/', protect, getPlannerByDate);
router.post('/', protect, savePlanner);

module.exports = router;