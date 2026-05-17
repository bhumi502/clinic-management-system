const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
    patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    appointment: { type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' },
    amount: { type: Number, required: true },
    status: { type: String, enum: ['unpaid', 'paid', 'pending'], default: 'unpaid' },
    billingDate: { type: Date, default: Date.now },
    paymentMethod: { type: String },
    items: [{
        description: { type: String },
        cost: { type: Number }
    }]
});

module.exports = mongoose.model('Bill', billSchema);
