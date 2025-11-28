const Feedback = require('../models/feedbackModel');
const Program = require('../models/programModel');

//    Get program feedback summary
//    GET /api/reports/program/:id/summary
// access  Private (Coordinator)
const getProgramSummary = async (req, res) => {
    try {
        const programId = req.params.id;
        const feedbacks = await Feedback.find({ program: programId });

        if (!feedbacks.length) {
            return res.json({ message: 'No feedback found for this program', stats: {} });
        }

        const totalFeedbacks = feedbacks.length;
        const sums = { q1: 0, q2: 0, q3: 0, q4: 0, q5: 0 };

        feedbacks.forEach((f) => {
            sums.q1 += f.ratings.q1;
            sums.q2 += f.ratings.q2;
            sums.q3 += f.ratings.q3;
            sums.q4 += f.ratings.q4;
            sums.q5 += f.ratings.q5;
        });

        const averages = {
            q1: sums.q1 / totalFeedbacks,
            q2: sums.q2 / totalFeedbacks,
            q3: sums.q3 / totalFeedbacks,
            q4: sums.q4 / totalFeedbacks,
            q5: sums.q5 / totalFeedbacks,
        };

        const overallAverage =
            (averages.q1 + averages.q2 + averages.q3 + averages.q4 + averages.q5) / 5;

        res.json({
            programId,
            totalFeedbacks,
            averages,
            overallAverage,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

//    Get faculty performance summary
//   GET /api/reports/faculty/:facultyId
// access  Private (Coordinator)
const getFacultyPerformance = async (req, res) => {
    try {
        const facultyId = req.params.facultyId;

        // Find all programs where this faculty taught
        const programs = await Program.find({ faculties: facultyId });
        const programIds = programs.map(p => p._id);

        // Find all feedback for these programs
        const feedbacks = await Feedback.find({ program: { $in: programIds } });

        if (!feedbacks.length) {
            return res.json({ message: 'No feedback found for this faculty', stats: {} });
        }

        const totalFeedbacks = feedbacks.length;
        let totalRatingSum = 0;

        feedbacks.forEach((f) => {
            const avg = (f.ratings.q1 + f.ratings.q2 + f.ratings.q3 + f.ratings.q4 + f.ratings.q5) / 5;
            totalRatingSum += avg;
        });

        const overallAverage = totalRatingSum / totalFeedbacks;

        res.json({
            facultyId,
            totalPrograms: programs.length,
            totalFeedbacks,
            overallAverage,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getProgramSummary,
    getFacultyPerformance,
};
