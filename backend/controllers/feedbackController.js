const Feedback = require('../models/feedbackModel');
const Program = require('../models/programModel');

//   Submit feedback
//    POST /api/programs/:id/feedback
// access   (Participant)
const submitFeedback = async (req, res) => {
    const { ratings, comments } = req.body;
    const programId = req.params.id;
    const participantId = req.user._id;

    try {
        // Check if enrolled
        const program = await Program.findById(programId);
        if (!program) {
            return res.status(404).json({ message: 'Program not found' });
        }

        if (!program.enrolledParticipants.includes(participantId)) {
            return res.status(403).json({ message: 'You are not enrolled in this program' });
        }

        // Check if already submitted
        const feedbackExists = await Feedback.findOne({
            program: programId,
            participant: participantId,
        });

        if (feedbackExists) {
            return res.status(400).json({ message: 'You have already submitted feedback for this program' });
        }

        const feedback = await Feedback.create({
            program: programId,
            participant: participantId,
            ratings,
            comments,
        });

        res.status(201).json(feedback);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

//    Get feedback for a program (Aggregated)
//  GET /api/programs/:id/feedback
// access   (Coordinator)
const getProgramFeedback = async (req, res) => {
    try {
        const feedbacks = await Feedback.find({ program: req.params.id }).populate('participant', 'name');
        res.json(feedbacks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//     Get my feedback
//    GET /api/feedback/my-feedback
// access   (Participant)
const getMyFeedback = async (req, res) => {
    try {
        const feedbacks = await Feedback.find({ participant: req.user._id })
            .populate({
                path: 'program',
                populate: { path: 'course' }
            });
        res.json(feedbacks);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports = {
    submitFeedback,
    getProgramFeedback,
    getMyFeedback
};
