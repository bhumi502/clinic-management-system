const express = require('express');
const router = express.Router();
const { 
    bookAppointment, 
    getAppointments, 
    approveAppointment, 
    cancelAppointment 
} = require('../controllers/appointmentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('patient'), bookAppointment);
router.get('/', protect, getAppointments);
router.put('/:id/approve', protect, authorize('admin', 'super_admin'), approveAppointment);
router.put('/:id/cancel', protect, cancelAppointment);

module.exports = router;
