const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
    appointmentDate: { type: Date, required: true },
    status: { 
        type: String, 
        enum: ['pending', 'approved', 'cancelled', 'completed'], 
        default: 'pending' 
    },
    reason: { type: String },
    notes: { type: String },
    medicalReports: [{ type: String }], // URLs to reports
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Appointment', appointmentSchema);
