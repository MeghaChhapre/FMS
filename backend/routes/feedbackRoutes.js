const express = require('express');
const router = express.Router();
const {
    submitFeedback,
    getProgramFeedback,
    getMyFeedback
} = require('../controllers/feedbackController');
const { protect, coordinator } = require('../middleware/authMiddleware');

router.get('/my-feedback', protect, getMyFeedback);

module.exports = router;
