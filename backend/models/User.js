const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { 
        type: String, 
        enum: ['super_admin', 'admin', 'patient', 'doctor', 'receptionist'], 
        default: 'patient' 
    },
    phoneNumber: { type: String },
    address: { type: String },
    dateOfBirth: { type: Date },
    allergies: { type: String },
    bloodType: { type: String },
    chronicDiseases: { type: String },
    pastIllnesses: { type: String },
    createdAt: { type: Date, default: Date.now }
});

// Hash password before saving - only if password is modified
userSchema.pre('save', async function() {
    // Only hash if password field has been modified
    if (!this.isModified('password')) {
        return;
    }

    // Ensure password exists and is a string
    if (!this.password || typeof this.password !== 'string') {
        return;
    }

    // Check if password is already hashed (bcrypt hashes start with $2a$, $2b$, or $2y$)
    if (this.password.startsWith('$2a$') || this.password.startsWith('$2b$') || this.password.startsWith('$2y$')) {
        console.log('Password already hashed, skipping hash');
        return;
    }

    try {
        // Generate salt and hash password
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    } catch (error) {
        console.error('Error hashing password:', error);
        throw error;
    }
});

// Compare entered password with hashed password in database
userSchema.methods.matchPassword = async function(enteredPassword) {
    try {
        return await bcrypt.compare(enteredPassword, this.password);
    } catch (error) {
        console.error('Error comparing passwords:', error);
        throw new Error('Password comparison failed');
    }
};

module.exports = mongoose.model('User', userSchema);
