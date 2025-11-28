const express = require('express');
const router = express.Router();
const {
    getProgramSummary,
    getFacultyPerformance,
} = require('../controllers/reportController');
const { protect, coordinator } = require('../middleware/authMiddleware');

router.get('/program/:id/summary', protect, coordinator, getProgramSummary);
router.get('/faculty/:facultyId', protect, coordinator, getFacultyPerformance);

module.exports = router;
