const Doctor = require('../models/Doctor');
const User = require('../models/User');
const Notification = require('../models/Notification');

// @desc    Get all doctors
// @route   GET /api/doctors
// @access  Public
const getDoctors = async (req, res) => {
    try {
        const doctors = await Doctor.find().populate('user', 'name email');
        res.json(doctors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create doctor profile
// @route   POST /api/doctors
// @access  Private/Admin
const createDoctor = async (req, res) => {
    const { name, email, phoneNumber, specialization, experience, fees, qualification, availability, clinic, bio } = req.body;

    try {
        // Validate required fields
        if (!name || !email || !specialization || !experience || !fees || !qualification) {
            return res.status(400).json({ message: 'Missing required fields: name, email, specialization, experience, fees, qualification' });
        }

        // Normalize email
        const normalizedEmail = email.trim().toLowerCase();

        // Check if user already exists
        let user = await User.findOne({ email: normalizedEmail });
        
        if (user) {
            if (user.role !== 'doctor') {
                return res.status(400).json({ message: 'User exists but is not assigned doctor role' });
            }
        } else {
            // Create the new doctor user with default password
            user = await User.create({
                name: name.trim(),
                email: normalizedEmail,
                phoneNumber: phoneNumber?.trim(),
                password: 'Doctor@123Temp', // Default temporary password - will be hashed by pre-save hook
                role: 'doctor'
            });
        }

        // Check if doctor profile already exists
        const doctorExists = await Doctor.findOne({ user: user._id });
        if (doctorExists) {
            return res.status(400).json({ message: 'Doctor profile already exists for this user' });
        }

        const doctor = await Doctor.create({
            user: user._id,
            specialization: specialization.trim(),
            experience: Number(experience),
            fees: Number(fees),
            qualification: qualification.trim(),
            availability,
            clinic,
            bio
        });

        // Notify Super Admins
        const superAdmins = await User.find({ role: 'super_admin' });
        for (const sa of superAdmins) {
            await Notification.create({
                user: sa._id,
                message: `New doctor profile created: Dr. ${name}`,
                type: 'system'
            });
        }

        // Fetch back with populated user to return full data
        const populatedDoctor = await Doctor.findById(doctor._id).populate('user', 'name email phoneNumber role');
        res.status(201).json(populatedDoctor);
    } catch (error) {
        console.error('Create doctor error:', error);
        res.status(500).json({ message: error.message || 'Failed to create doctor profile' });
    }
};

// @desc    Update doctor profile
// @route   PUT /api/doctors/:id
// @access  Private/Admin or Doctor
const updateDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id);
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

        const updatedDoctor = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedDoctor);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete doctor
// @route   DELETE /api/doctors/:id
// @access  Private/Admin
const deleteDoctor = async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id);
        if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

        await doctor.deleteOne();
        res.json({ message: 'Doctor removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getDoctors, createDoctor, updateDoctor, deleteDoctor };
