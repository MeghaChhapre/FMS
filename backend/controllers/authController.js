const User = require('../models/userModel');
const bcrypt = require('bcryptjs');


// route   POST /api/auth/login

const loginUser = async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
        res.json({
            _id: user._id,
            username: user.username,
            name: user.name,
            email: user.email,
            role: user.role,
             
        });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
};

// @route   POST /api/auth/register

const registerUser = async (req, res) => {
    const { name, email, password, role } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // We can set username to email or leave it empty if schema allows
    const username = email.split('@')[0];

    const user = await User.create({
        username,
        password: hashedPassword,
        role,
        name,
        email,
    });

    if (user) {
        res.status(201).json({
            _id: user._id,
            username: user.username,
            name: user.name,
            email: user.email,
            role: user.role,
           
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
};

module.exports = { loginUser, registerUser };
