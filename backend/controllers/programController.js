const Program = require('../models/programModel');
const User = require('../models/userModel');

//     Get all programs
//    GET /api/programs
// 
const getPrograms = async (req, res) => {
    try {
        const programs = await Program.find({})
            .populate('course', 'title code')
            .populate('coordinator', 'name')
            .populate('faculties', 'name skills')
            .populate('enrolledParticipants', 'name email');
        res.json(programs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//    Get single program
//  GET /api/programs/:id
//
const getProgramById = async (req, res) => {
    try {
        const program = await Program.findById(req.params.id)
            .populate('course')
            .populate('coordinator', 'name')
            .populate('faculties')
            .populate('enrolledParticipants', 'name email');

        if (program) {
            res.json(program);
        } else {
            res.status(404).json({ message: 'Program not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//    Create a program
//    POST /api/programs
//
const createProgram = async (req, res) => {
    const {
        course,
        faculties,
        startDate,
        endDate,
        location,
        capacity,
    } = req.body;

    try {
        const program = await Program.create({
            course,
            coordinator: req.user._id,
            faculties,
            startDate,
            endDate,
            location,
            capacity,
        });

        res.status(201).json(program);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//    Update a program
//    PUT /api/programs/:id
// access  Private (Coordinator)
const updateProgram = async (req, res) => {
    try {
        const program = await Program.findById(req.params.id);

        if (program) {
            program.course = req.body.course || program.course;
            program.faculties = req.body.faculties || program.faculties;
            program.startDate = req.body.startDate || program.startDate;
            program.endDate = req.body.endDate || program.endDate;
            program.location = req.body.location || program.location;
            program.capacity = req.body.capacity || program.capacity;
            program.status = req.body.status || program.status;

            const updatedProgram = await program.save();
            res.json(updatedProgram);
        } else {
            res.status(404).json({ message: 'Program not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//    Delete a program
//    DELETE /api/programs/:id
// access  Private (Coordinator)
const deleteProgram = async (req, res) => {
    try {
        const program = await Program.findById(req.params.id);

        if (program) {
            await program.deleteOne();
            res.json({ message: 'Program removed' });
        } else {
            res.status(404).json({ message: 'Program not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//    Enroll participant
//   POST /api/programs/:id/enroll
//   Private (Coordinator & Participant)
const enrollParticipant = async (req, res) => {
    try {
        const program = await Program.findById(req.params.id);
        const participantId = req.body.participantId || req.user._id; // Coordinator can pass ID, Participant uses own ID

        // If coordinator is enrolling someone else, check if that user exists and is a participant
        if (req.user.role === 'COORDINATOR' && req.body.participantId) {
            const user = await User.findById(participantId);
            if (!user || user.role !== 'PARTICIPANT') {
                return res.status(400).json({ message: 'Invalid participant ID' });
            }
        }

        if (program) {
            if (program.enrolledParticipants.includes(participantId)) {
                return res.status(400).json({ message: 'Participant already enrolled' });
            }

            if (program.enrolledParticipants.length >= program.capacity) {
                return res.status(400).json({ message: 'Program is full' });
            }

            program.enrolledParticipants.push(participantId);
            await program.save();
            res.json({ message: 'Enrolled successfully' });
        } else {
            res.status(404).json({ message: 'Program not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//   Get my enrollments
//  GET /api/programs/my-enrollments
// access  Private (Participant)
const getMyEnrollments = async (req, res) => {
    try {
        const programs = await Program.find({ enrolledParticipants: req.user._id })
            .populate('course')
            .populate('coordinator', 'name');
        res.json(programs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


module.exports = {
    getPrograms,
    getProgramById,
    createProgram,
    updateProgram,
    deleteProgram,
    enrollParticipant,
    getMyEnrollments
};
