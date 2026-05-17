require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Models
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Appointment = require('../models/Appointment');
const Bill = require('../models/Bill');
const Notification = require('../models/Notification');

// Connect to DB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/clinic_db');

const generatePassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

const importData = async () => {
  try {
    // Clear Existing Data
    await User.deleteMany();
    await Doctor.deleteMany();
    await Appointment.deleteMany();
    await Bill.deleteMany();
    await Notification.deleteMany();

    console.log('Existing Data Cleared...');

    // 1. Create Users
    const passwordHash = await generatePassword('password123');

    const users = await User.create([
      { name: 'Super Admin', email: 'super@clinic.com', password: 'password123', role: 'super_admin' },
      { name: 'Admin One', email: 'admin1@clinic.com', password: 'password123', role: 'admin' },
      { name: 'Dr. Bhumi', email: 'bhumi@gmail.com', password: 'password123', role: 'doctor' },
      { name: 'Patient John', email: 'abc@gmail.com', password: 'password123', role: 'patient' }
    ]);

    console.log('Users Created');
    console.log('Database successfully seeded!');
    process.exit();

  } catch (error) {
    console.error(`Error with seeding: ${error}`);
    process.exit(1);
  }
};

importData();
