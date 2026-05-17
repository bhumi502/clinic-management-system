const express = require('express');
const router = express.Router();
const { createBill, getBills, updateBill } = require('../controllers/billingController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, authorize('admin', 'super_admin'), createBill);
router.get('/', protect, getBills);
router.put('/:id', protect, authorize('super_admin'), updateBill);

module.exports = router;
