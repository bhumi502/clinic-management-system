const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const resetPassword = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('DB Connected');
        
        const user = await User.findOne({ email: 'xyz@gmail.com' });
        if (user) {
            user.password = 'ModernCare@123';
            await user.save();
            console.log('Password reset successfully for xyz@gmail.com');
        } else {
            console.log('User not found');
        }
        
        process.exit(0);
    } catch (err) {
        console.error('Reset failed:', err.message);
        process.exit(1);
    }
};

resetPassword();
