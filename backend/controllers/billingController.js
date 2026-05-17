const Bill = require('../models/Bill');
const Appointment = require('../models/Appointment');
const Notification = require('../models/Notification');

// @desc    Create bill
// @route   POST /api/bills
// @access  Private/Admin
const createBill = async (req, res) => {
    const { patientId, appointmentId, amount, items, status } = req.body;

    try {
        const bill = await Bill.create({
            patient: patientId,
            appointment: appointmentId,
            amount,
            items,
            status: status || 'unpaid'
        });

        // Notify Patient
        await Notification.create({
            user: patientId,
            message: `New bill created: ₹${amount}`,
            type: 'billing'
        });

        const populatedBill = await bill.populate('patient', 'name email');
        res.status(201).json(populatedBill);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get bills
// @route   GET /api/bills
// @access  Private
const getBills = async (req, res) => {
    try {
        let query = {};
        if (req.user.role === 'patient') query = { patient: req.user._id };

        const bills = await Bill.find(query)
            .populate('patient', 'name email')
            .populate('appointment');
        res.json(bills);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update bill
// @route   PUT /api/bills/:id
// @access  Private/SuperAdmin
const updateBill = async (req, res) => {
    try {
        const { amount, status, items } = req.body;
        const bill = await Bill.findById(req.params.id);
        if (!bill) return res.status(404).json({ message: 'Bill not found' });

        if (amount !== undefined) bill.amount = amount;
        if (status !== undefined) bill.status = status;
        if (items !== undefined) bill.items = items;

        const updated = await bill.save();
        res.json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createBill, getBills, updateBill };
