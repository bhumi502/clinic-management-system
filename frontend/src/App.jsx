import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import ReceptionDashboard from './pages/ReceptionDashboard';
import ManageDoctors from './pages/ManageDoctors';
import ManagePatients from './pages/ManagePatients';
import ManageAdmins from './pages/ManageAdmins';
import ManageClinics from './pages/ManageClinics';
import BookAppointment from './pages/BookAppointment';
import Appointments from './pages/Appointments';
import Billing from './pages/Billing';
import NotFound from './pages/NotFound';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const userInfo = (() => {
        try {
            return JSON.parse(localStorage.getItem('userInfo'));
        } catch (e) {
            return null;
        }
    })();
    
    if (!userInfo || !userInfo.role) return <Navigate to="/login" />;
    if (allowedRoles && !allowedRoles.includes(userInfo.role)) return <Navigate to="/unauthorized" />;
    
    return (
        <div className="flex min-h-screen bg-gray-50 font-sans">
            <Sidebar role={userInfo.role} />
            <div className="flex-1 flex flex-col">
                <Navbar user={userInfo} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6 lg:p-8">
                    {children}
                </main>
                <Footer />
            </div>
        </div>
    );
};

function App() {
    return (
        <Routes>
            {/* Base Redirect */}
            <Route path="/" element={<Navigate to="/login" />} />
            
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Patient Routes */}
            <Route path="/patient" element={
                <ProtectedRoute allowedRoles={['patient']}>
                    <PatientDashboard />
                </ProtectedRoute>
            } />
            <Route path="/book-appointment" element={
                <ProtectedRoute allowedRoles={['patient']}>
                    <BookAppointment />
                </ProtectedRoute>
            } />
            <Route path="/appointments" element={
                <ProtectedRoute allowedRoles={['patient', 'admin', 'super_admin']}>
                    <Appointments />
                </ProtectedRoute>
            } />
            <Route path="/billing" element={
                <ProtectedRoute allowedRoles={['patient', 'admin', 'super_admin']}>
                    <Billing />
                </ProtectedRoute>
            } />

            {/* Admin Routes (Unified Doctor/Reception/Admin) */}
            <Route path="/admin" element={
                <ProtectedRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                </ProtectedRoute>
            } />
            <Route path="/manage-doctors" element={
                <ProtectedRoute allowedRoles={['admin', 'super_admin']}>
                    <ManageDoctors />
                </ProtectedRoute>
            } />
            <Route path="/manage-patients" element={
                <ProtectedRoute allowedRoles={['admin']}>
                    <ManagePatients />
                </ProtectedRoute>
            } />

            {/* Super Admin Routes */}
            <Route path="/super-admin" element={
                <ProtectedRoute allowedRoles={['super_admin']}>
                    <SuperAdminDashboard />
                </ProtectedRoute>
            } />
            <Route path="/manage-admins" element={
                <ProtectedRoute allowedRoles={['super_admin']}>
                    <ManageAdmins />
                </ProtectedRoute>
            } />
            <Route path="/manage-clinics" element={
                <ProtectedRoute allowedRoles={['super_admin']}>
                    <ManageClinics />
                </ProtectedRoute>
            } />

            {/* Fallback */}
            <Route path="/unauthorized" element={<NotFound />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default App;
