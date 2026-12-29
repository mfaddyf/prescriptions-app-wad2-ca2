import express from 'express';
import User from './userModel';
import asyncHandler from 'express-async-handler';
import jwt from 'jsonwebtoken';

const router = express.Router();

// POST /api/users?action=register signs up, POST /api/users logs in
router.post('/', asyncHandler(async (req, res) => {
    const { username, password } = req.body || {};
    if (typeof username !== 'string' || typeof password !== 'string' || !username.trim() || !password) {
        return res.status(400).json({ success: false, msg: 'Username and password are required.' });
    }
    if (req.query.action === 'register') {
        await registerUser(username.trim(), password, res);
    } else {
        await authenticateUser(username.trim(), password, res);
    }
}));

async function registerUser(username, password, res) {
    const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!pattern.test(password)) {
        return res.status(400).json({ success: false, msg: 'Password must be at least 8 characters, including one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&).' });
    }

    const existingUser = await User.findByUserName(username);
    if (existingUser) {
        return res.status(409).json({ success: false, msg: 'That username is already taken.' });
    }

    await User.create({ username, password });
    res.status(201).json({ success: true, msg: 'User successfully created.' });
}

async function authenticateUser(username, password, res) {
    const user = await User.findByUserName(username);
    const isMatch = user && await user.comparePassword(password);
    if (!isMatch) {
        return res.status(401).json({ success: false, msg: 'Incorrect username or password.' });
    }

    const token = jwt.sign({ username: user.username }, process.env.SECRET, { expiresIn: '7d' });
    res.status(200).json({ success: true, token: 'BEARER ' + token });
}

export default router;