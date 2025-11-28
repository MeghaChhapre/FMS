const Course = require('../models/courseModel');

//Get all courses
//GET /api/courses

const getCourses = async (req, res) => {
    try {
        const courses = await Course.find({});
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a course
// POST /api/courses
// access  Private (Coordinator)
const createCourse = async (req, res) => {
    const { code, title, description, duration } = req.body;

    try {
        const courseExists = await Course.findOne({ code });
        if (courseExists) {
            return res.status(400).json({ message: 'Course already exists' });
        }

        const course = await Course.create({
            code,
            title,
            description,
            duration,
        });

        res.status(201).json(course);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//  Update a course
//PUT /api/courses/:id
// access   (Coordinator)
const updateCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (course) {
            course.code = req.body.code || course.code;
            course.title = req.body.title || course.title;
            course.description = req.body.description || course.description;
            course.duration = req.body.duration || course.duration;

            const updatedCourse = await course.save();
            res.json(updatedCourse);
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//     Delete a course
//   DELETE /api/courses/:id
// access   (Coordinator)
const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (course) {
            await course.deleteOne();
            res.json({ message: 'Course removed' });
        } else {
            res.status(404).json({ message: 'Course not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getCourses,
    createCourse,
    updateCourse,
    deleteCourse,
};
