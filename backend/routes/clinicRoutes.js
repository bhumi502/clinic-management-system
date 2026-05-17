const express = require('express');
const router = express.Router();
const { getClinics, createClinic, updateClinic, deleteClinic } = require('../controllers/clinicController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', protect, getClinics);
router.post('/', protect, createClinic);
router.put('/:id', protect, updateClinic);
router.delete('/:id', protect, deleteClinic);

module.exports = router;
