const express = require('express');
const router = express.Router();
const {
    getFaculties,
    createFaculty,
    updateFaculty,
    deleteFaculty,
} = require('../controllers/facultyController');
const { protect, coordinator } = require('../middleware/authMiddleware');

router.route('/').get(protect, coordinator, getFaculties).post(protect, coordinator, createFaculty);
router
    .route('/:id')
    .put(protect, coordinator, updateFaculty)
    .delete(protect, coordinator, deleteFaculty);

module.exports = router;
