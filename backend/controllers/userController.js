const User = require('../models/User');
const Notification = require('../models/Notification');

// @desc    Get all admins
// @route   GET /api/users/admins
// @access  Private/SuperAdmin
const getAdmins = async (req, res) => {
    try {
        const admins = await User.find({ role: 'admin' }).select('-password');
        res.json(admins);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get dashboard stats
// @route   GET /api/users/stats
// @access  Private/SuperAdmin
const getDashboardStats = async (req, res) => {
    try {
        const Clinic = require('../models/Clinic');
        const clinicCount = await Clinic.countDocuments();
        const totalUsers = await User.countDocuments();
        const totalAdmins = await User.countDocuments({ role: 'admin' });
        const totalDoctors = await User.countDocuments({ role: 'doctor' });

        res.json({
            clinics: clinicCount,
            users: totalUsers,
            admins: totalAdmins,
            doctors: totalDoctors,
            uptime: '99.9%' // Static for now as it's a typical dashboard metric
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete user
// @route   DELETE /api/users/:id
// @access  Private/SuperAdmin
const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        
        await user.deleteOne();
        res.json({ message: 'User removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get notifications
// @route   GET /api/notifications
// @access  Private
const getNotifications = async (req, res) => {
    try {
        const notifications = await Notification.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(notifications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Mark notification as read
// @route   PUT /api/notifications/:id/read
// @access  Private
const markAsRead = async (req, res) => {
    try {
        const notification = await Notification.findById(req.params.id);
        if (!notification) return res.status(404).json({ message: 'Notification not found' });

        notification.isRead = true;
        await notification.save();
        res.json(notification);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all patients
// @route   GET /api/users/patients
// @access  Private/Admin,SuperAdmin
const getPatients = async (req, res) => {
    try {
        const patients = await User.find({ role: 'patient' }).select('name email _id');
        res.json(patients);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get patient health record
// @route   GET /api/users/patient/:id/record
// @access  Private/Admin,SuperAdmin
const getPatientHealthRecord = async (req, res) => {
    try {
        const Appointment = require('../models/Appointment');
        const Bill = require('../models/Bill');

        const patientId = req.params.id;
        
        // Parallel fetching for performance
        const [patient, appointments, bills] = await Promise.all([
            User.findById(patientId).select('name email role phoneNumber address createdAt'),
            Appointment.find({ patient: patientId })
                .populate({
                    path: 'doctor',
                    populate: { path: 'user', select: 'name email' }
                })
                .sort({ appointmentDate: -1 }),
            Bill.find({ patient: patientId }).sort({ createdAt: -1 })
        ]);

        if (!patient) return res.status(404).json({ message: 'Patient not found' });

        res.json({
            patient,
            appointments,
            bills
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            user.name = req.body.name || user.name;
            user.phoneNumber = req.body.phoneNumber || user.phoneNumber;
            user.address = req.body.address || user.address;
            user.dateOfBirth = req.body.dateOfBirth || user.dateOfBirth;
            user.allergies = req.body.allergies || user.allergies;
            user.bloodType = req.body.bloodType || user.bloodType;
            user.chronicDiseases = req.body.chronicDiseases || user.chronicDiseases;
            user.pastIllnesses = req.body.pastIllnesses || user.pastIllnesses;

            const updatedUser = await user.save();

            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                role: updatedUser.role,
                phoneNumber: updatedUser.phoneNumber,
                address: updatedUser.address,
                dateOfBirth: updatedUser.dateOfBirth,
                allergies: updatedUser.allergies,
                bloodType: updatedUser.bloodType,
                chronicDiseases: updatedUser.chronicDiseases,
                pastIllnesses: updatedUser.pastIllnesses,
                token: req.headers.authorization ? req.headers.authorization.split(' ')[1] : undefined
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getAdmins, deleteUser, getNotifications, markAsRead, getDashboardStats, getPatients, getPatientHealthRecord, updateUserProfile };
