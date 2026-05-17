import axios from 'axios';

const API = axios.create({ baseURL: 'http://127.0.0.1:5000/api' });

// Add token to requests
API.interceptors.request.use((req) => {
    try {
        const userInfo = localStorage.getItem('userInfo');
        if (userInfo) {
            const parsed = JSON.parse(userInfo);
            if (parsed && parsed.token) {
                req.headers.Authorization = `Bearer ${parsed.token}`;
            }
        }
    } catch (err) {
        console.error('Error parsing userInfo from localStorage:', err);
        // Continue without token if parsing fails
    }
    return req;
});

// Handle response errors
API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem('userInfo');
        }
        return Promise.reject(error);
    }
);

export const login = (formData) => API.post('/auth/login', formData);
export const register = (formData) => API.post('/auth/register', formData);

export const fetchDoctors = () => API.get('/doctors');
export const createDoctor = (doctorData) => API.post('/doctors', doctorData);
export const updateDoctor = (id, doctorData) => API.put(`/doctors/${id}`, doctorData);
export const deleteDoctor = (id) => API.delete(`/doctors/${id}`);

export const fetchAppointments = () => API.get('/appointments');
export const bookAppointment = (appointmentData) => API.post('/appointments', appointmentData);
export const approveAppointment = (id) => API.put(`/appointments/${id}/approve`);
export const cancelAppointment = (id) => API.put(`/appointments/${id}/cancel`);

export const fetchBills = () => API.get('/bills');
export const createBill = (billData) => API.post('/bills', billData);
export const updateBill = (id, billData) => API.put(`/bills/${id}`, billData);
export const fetchPatients = () => API.get('/users/patients');
export const fetchPatientRecord = (id) => API.get(`/users/patient/${id}/record`);

export const fetchNotifications = () => API.get('/users/notifications');
export const markNotificationAsRead = (id) => API.put(`/users/notifications/${id}`);
export const fetchAdmins = () => API.get('/users/admins');
export const fetchDashboardStats = () => API.get('/users/stats');
export const deleteUser = (id) => API.delete(`/users/${id}`);
export const updateProfile = (data) => API.put('/users/profile', data);

export const fetchClinics = () => API.get('/clinics');
export const createClinic = (clinicData) => API.post('/clinics', clinicData);
export const updateClinic = (id, clinicData) => API.put(`/clinics/${id}`, clinicData);
export const deleteClinic = (id) => API.delete(`/clinics/${id}`);

export default API;
