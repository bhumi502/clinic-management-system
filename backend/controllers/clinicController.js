const Clinic = require('../models/Clinic');

// @desc    Get all clinics
// @route   GET /api/clinics
// @access  Private/SuperAdmin
const getClinics = async (req, res) => {
    try {
        const clinics = await Clinic.find({}).sort({ createdAt: -1 });
        res.json(clinics);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Register new clinic
// @route   POST /api/clinics
// @access  Private/SuperAdmin
const createClinic = async (req, res) => {
    try {
        const { name, location, phone, status } = req.body;
        const clinic = new Clinic({ name, location, phone, status });
        const savedClinic = await clinic.save();
        res.status(201).json(savedClinic);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update clinic
// @route   PUT /api/clinics/:id
// @access  Private/SuperAdmin
const updateClinic = async (req, res) => {
    try {
        const { name, location, phone, status } = req.body;
        const clinic = await Clinic.findById(req.params.id);

        if (clinic) {
            clinic.name = name || clinic.name;
            clinic.location = location || clinic.location;
            clinic.phone = phone || clinic.phone;
            clinic.status = status || clinic.status;

            const updatedClinic = await clinic.save();
            res.json(updatedClinic);
        } else {
            res.status(404).json({ message: 'Clinic node not located' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete clinic
// @route   DELETE /api/clinics/:id
// @access  Private/SuperAdmin
const deleteClinic = async (req, res) => {
    try {
        const clinic = await Clinic.findById(req.params.id);
        if (clinic) {
            await Clinic.findByIdAndDelete(req.params.id);
            res.json({ message: 'Clinic node registration revoked' });
        } else {
            res.status(404).json({ message: 'Clinic node not located' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getClinics, createClinic, updateClinic, deleteClinic };
