const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Models
const User = require('./models/User');
const Doctor = require('./models/Doctor');
const Appointment = require('./models/Appointment');
const Bill = require('./models/Bill');
const Notification = require('./models/Notification');

dotenv.config();

const cleanDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('--- Database Cleanup Started ---');

        // 1. Transactional/Profile Data (Delete All)
        await Bill.deleteMany({});
        console.log('✔ Bills cleared');
        
        await Appointment.deleteMany({});
        console.log('✔ Appointments cleared');
        
        await Doctor.deleteMany({});
        console.log('✔ Doctor profiles cleared');
        
        await Notification.deleteMany({});
        console.log('✔ Notifications cleared');

        // 2. Users (Delete all except admins)
        // We preserve 'xyz@gmail.com' and any other admin for safety
        const result = await User.deleteMany({
            email: { $nin: ['xyz@gmail.com', 'super@clinic.com'] },
            role: { $nin: ['super_admin', 'admin'] }
        });
        console.log(`✔ Deleted ${result.deletedCount} non-admin users`);
        
        // Also remove any role-based dummy admins that aren't the user's
        await User.deleteMany({
            email: { $in: ['admin1@clinic.com', 'bhumi@gmail.com'] }
        });
        console.log('✔ Legacy dummy admins cleared');

        console.log('\n--- Cleanup Complete ---');
        console.log('System is now ready for manual data entry.');
        process.exit(0);
    } catch (err) {
        console.error('Cleanup failed:', err.message);
        process.exit(1);
    }
};

cleanDB();
