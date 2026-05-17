const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const findUser = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('DB Connected');
        const users = await User.find({ email: { $in: ['bhumi30@gmail.com', 'xyz@gmail.com'] } });
        console.log('Found users:', users);
        process.exit(0);
    } catch (err) {
        console.error('Search failed:', err.message);
        process.exit(1);
    }
};

findUser();
