const express = require('express');
const { getUserAnalytics, getOverallStats } = require('../controllers/analyticsController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);
router.get('/user', getUserAnalytics);
router.get('/stats', getOverallStats);

module.exports = router;