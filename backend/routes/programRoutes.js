const express = require('express');
const router = express.Router();
const {
    getPrograms,
    getProgramById,
    createProgram,
    updateProgram,
    deleteProgram,
    enrollParticipant,
    getMyEnrollments
} = require('../controllers/programController');
const { protect, coordinator } = require('../middleware/authMiddleware');

router.route('/').get(protect, getPrograms).post(protect, coordinator, createProgram);
router.route('/my-enrollments').get(protect, getMyEnrollments);
router
    .route('/:id')
    .get(protect, getProgramById)
    .put(protect, coordinator, updateProgram)
    .delete(protect, coordinator, deleteProgram);

router.route('/:id/enroll').post(protect, enrollParticipant);

const { submitFeedback, getProgramFeedback } = require('../controllers/feedbackController');
router.route('/:id/feedback')
    .post(protect, submitFeedback)
    .get(protect, coordinator, getProgramFeedback);

module.exports = router;
