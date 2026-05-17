const express = require('express');
const router = express.Router();
const { 
    getNotifications, 
    markAsRead,
    getAdmins,
    deleteUser,
    getDashboardStats,
    getPatients,
    getPatientHealthRecord,
    updateUserProfile
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/notifications', protect, getNotifications);
router.put('/notifications/:id', protect, markAsRead);
router.put('/profile', protect, updateUserProfile);

// Super Admin only routes
router.get('/stats', protect, getDashboardStats);
router.get('/admins', protect, getAdmins);
router.get('/patients', protect, getPatients);
router.get('/patient/:id/record', protect, getPatientHealthRecord);
router.delete('/:id', protect, deleteUser);

module.exports = router;
