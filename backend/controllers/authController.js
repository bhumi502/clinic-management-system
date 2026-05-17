const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Notification = require('../models/Notification');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
    const { name, email, password, role } = req.body;
    console.log('Register Request:', { name, email, role });

    try {
        // Validate password
        if (!password || password.trim().length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters long' });
        }

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create user with password - bcrypt pre-save hook will hash it
        const user = await User.create({ 
            name: name.trim(), 
            email: email.trim().toLowerCase(), 
            password: password.trim(), 
            role: role || 'patient' 
        });

        if (user) {
            // Notify Super Admin if an Admin or Doctor is registered
            if (['admin', 'doctor'].includes(user.role)) {
                const superAdmins = await User.find({ role: 'super_admin' });
                for (const sa of superAdmins) {
                    await Notification.create({
                        user: sa._id,
                        message: `New ${user.role} registered: ${user.name}`,
                        type: 'system'
                    });
                }
            }

            res.status(201).json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ message: error.message || 'Registration failed' });
    }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
    const { email, password } = req.body;
    console.log('Login Request received for:', email);

    try {
        // Validate input
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required' });
        }

        const user = await User.findOne({ email: email.trim().toLowerCase() });
        console.log('User found:', user ? 'Yes' : 'No');

        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        // Use matchPassword method from User model
        const isPasswordMatch = await user.matchPassword(password.trim());
        
        if (isPasswordMatch) {
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id),
            });
        } else {
            console.log('Password mismatch for user:', email);
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ message: error.message || 'Login failed' });
    }
};

module.exports = { registerUser, loginUser };
