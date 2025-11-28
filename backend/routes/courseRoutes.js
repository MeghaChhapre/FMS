const express = require('express');
const router = express.Router();
const {
    getCourses,
    createCourse,
    updateCourse,
    deleteCourse,
} = require('../controllers/courseController');
const { protect, coordinator } = require('../middleware/authMiddleware');

router.route('/').get(protect, coordinator, getCourses).post(protect, coordinator, createCourse);
router
    .route('/:id')
    .put(protect, coordinator, updateCourse)
    .delete(protect, coordinator, deleteCourse);

module.exports = router;
