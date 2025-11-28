const express = require('express');
const router = express.Router();
const { getParticipants } = require('../controllers/userController');
const { protect, coordinator } = require('../middleware/authMiddleware');

router.get('/participants', protect, coordinator, getParticipants);

module.exports = router;
