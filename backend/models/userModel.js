const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    username: {
        type: String,
        // username is optional now, we use email for login
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['COORDINATOR', 'PARTICIPANT'],
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    }
}, {
    timestamps: true,
});

const User = mongoose.model('User', userSchema);

module.exports = User;
