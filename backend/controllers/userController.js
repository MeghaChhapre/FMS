const User = require('../models/userModel');

//   Get all participants
//  GET /api/users/participants
//access  (Coordinator)
const getParticipants = async (req, res) => {
    try {
        const participants = await User.find({ role: 'PARTICIPANT' }).select('-password');
        res.json(participants);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getParticipants,
};
