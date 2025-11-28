const mongoose = require('mongoose');

const feedbackSchema = mongoose.Schema({
    program: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Program',
        required: true,
    },
    participant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    ratings: {
        
        //  "set of fixed questions 1-5".
        // define them generically for now: q1, q2, q3, q4, q5
        q1: { type: Number, min: 1, max: 5, required: true }, // e.g., Content Quality
        q2: { type: Number, min: 1, max: 5, required: true }, // e.g., Instructor Knowledge
        q3: { type: Number, min: 1, max: 5, required: true }, // e.g., Pacing
        q4: { type: Number, min: 1, max: 5, required: true }, // e.g., Practical Examples
        q5: { type: Number, min: 1, max: 5, required: true }, // e.g., Overall Satisfaction
    },
    comments: {
        type: String,
    },
}, {
    timestamps: true,
});

// Ensure one feedback per participant per program
feedbackSchema.index({ program: 1, participant: 1 }, { unique: true });

const Feedback = mongoose.model('Feedback', feedbackSchema);

module.exports = Feedback;
