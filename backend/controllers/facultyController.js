const Faculty = require('../models/facultyModel');

//   Get all faculties
//    GET /api/faculties
// access   (Coordinator)
const getFaculties = async (req, res) => {
    try {
        const keyword = req.query.skill
            ? {
                skills: {
                    $regex: req.query.skill,
                    $options: 'i',
                },
            }
            : {};

        const faculties = await Faculty.find({ ...keyword });
        res.json(faculties);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//   Create a faculty
// POST /api/faculties
// access   (Coordinator)
const createFaculty = async (req, res) => {
    const { name, email, skills } = req.body;

    try {
        const facultyExists = await Faculty.findOne({ email });
        if (facultyExists) {
            return res.status(400).json({ message: 'Faculty already exists' });
        }

        const faculty = await Faculty.create({
            name,
            email,
            skills,
        });

        res.status(201).json(faculty);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//   Update a faculty
//   PUT /api/faculties/:id
// access  (Coordinator)
const updateFaculty = async (req, res) => {
    try {
        const faculty = await Faculty.findById(req.params.id);

        if (faculty) {
            faculty.name = req.body.name || faculty.name;
            faculty.email = req.body.email || faculty.email;
            faculty.skills = req.body.skills || faculty.skills;

            const updatedFaculty = await faculty.save();
            res.json(updatedFaculty);
        } else {
            res.status(404).json({ message: 'Faculty not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//   Delete a faculty
//    DELETE /api/faculties/:id
// access   (Coordinator)
const deleteFaculty = async (req, res) => {
    try {
        const faculty = await Faculty.findById(req.params.id);

        if (faculty) {
            await faculty.deleteOne();
            res.json({ message: 'Faculty removed' });
        } else {
            res.status(404).json({ message: 'Faculty not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getFaculties,
    createFaculty,
    updateFaculty,
    deleteFaculty,
};
