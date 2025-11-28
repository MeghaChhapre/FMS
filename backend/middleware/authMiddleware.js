const User = require('../models/userModel');

const protect = async (req, res, next) => {
    try {
        // Auto-Auth: Always log in as the first user in the DB
        const user = await User.findOne({});

        if (!user) {
            return res.status(401).json({ message: 'No users found in database to auto-authenticate' });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error(error);
        res.status(401).json({ message: 'Auto-auth failed' });
    }
};

const coordinator = (req, res, next) => {
    // Auto-Auth: Bypass coordinator check
    next();
};

module.exports = { protect, coordinator };
