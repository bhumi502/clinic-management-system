const mongoose = require('mongoose');

const clinicSchema = new mongoose.Schema({
    name: { type: String, required: true },
    location: { type: String, required: true },
    phone: { type: String, required: true },
    status: { type: String, default: 'Active' },
}, { timestamps: true });

module.exports = mongoose.model('Clinic', clinicSchema);
