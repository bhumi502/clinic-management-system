const Appointment = require('../models/Appointment');
const Notification = require('../models/Notification');
const User = require('../models/User');

// @desc    Book appointment
// @route   POST /api/appointments
// @access  Private/Patient
const bookAppointment = async (req, res) => {
    const { doctorId, appointmentDate, reason } = req.body;

    try {
        const appointment = await Appointment.create({
            patient: req.user._id,
            doctor: doctorId,
            appointmentDate,
            reason
        });

        // Notify Admins and SuperAdmins
        const admins = await User.find({ role: { $in: ['admin', 'super_admin'] } });
        for (const admin of admins) {
            await Notification.create({
                user: admin._id,
                message: `New appointment booked by ${req.user.name}`,
                type: 'appointment'
            });
        }

        res.status(201).json(appointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all appointments
// @route   GET /api/appointments
// @access  Private
const getAppointments = async (req, res) => {
    try {
        let query = {};
        if (req.user.role === 'patient') query = { patient: req.user._id };
        if (req.user.role === 'doctor') {
            // Need to find doctor profile first
            // simplified for now
        }

        const appointments = await Appointment.find(query)
            .populate('patient', 'name email')
            .populate({
                path: 'doctor',
                populate: { path: 'user', select: 'name' }
            });
        res.json(appointments);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Approve appointment
// @route   PUT /api/appointments/:id/approve
// @access  Private/Admin
const approveAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

        appointment.status = 'approved';
        await appointment.save();

        await Notification.create({
            user: appointment.patient,
            message: 'Your appointment has been approved',
            type: 'appointment'
        });

        res.json(appointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Cancel appointment
// @route   PUT /api/appointments/:id/cancel
// @access  Private
const cancelAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findById(req.params.id);
        if (!appointment) return res.status(404).json({ message: 'Appointment not found' });

        appointment.status = 'cancelled';
        await appointment.save();

        await Notification.create({
            user: appointment.patient,
            message: 'Your appointment has been cancelled',
            type: 'appointment'
        });

        res.json(appointment);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { bookAppointment, getAppointments, approveAppointment, cancelAppointment };
