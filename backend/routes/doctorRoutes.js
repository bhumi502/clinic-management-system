const express = require('express');
const router = express.Router();
const { getDoctors, createDoctor, updateDoctor, deleteDoctor } = require('../controllers/doctorController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', getDoctors);
router.post('/', protect, authorize('admin', 'super_admin'), createDoctor);
router.put('/:id', protect, authorize('admin', 'super_admin', 'doctor'), updateDoctor);
router.delete('/:id', protect, authorize('admin', 'super_admin'), deleteDoctor);

module.exports = router;
