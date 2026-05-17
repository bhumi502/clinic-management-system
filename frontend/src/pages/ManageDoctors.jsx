import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchDoctors, createDoctor, updateDoctor, deleteDoctor } from '../services/api';
import { Trash2, Edit2, Search, Activity, ChevronRight, X, Briefcase, GraduationCap, Banknote } from 'lucide-react';
import { assets } from '../assets/assets';
import Toast from '../components/Toast';

const ManageDoctors = () => {
    const [doctors, setDoctors] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [toast, setToast] = useState(null);
    const location = useLocation();
    const [searchTerm, setSearchTerm] = useState(() => {
        const params = new URLSearchParams(window.location.search);
        return params.get('q') || '';
    });
    const [newDoctor, setNewDoctor] = useState({
        name: '',
        email: '',
        phoneNumber: '',
        specialization: '',
        experience: '',
        fees: '',
        qualification: ''
    });

    // Edit doctor modal
    const [editDoctor, setEditDoctor] = useState(null);
    const [editForm, setEditForm] = useState({
        specialization: '',
        experience: '',
        fees: '',
        qualification: ''
    });
    const [saving, setSaving] = useState(false);


    useEffect(() => {
        loadDoctors();
    }, []);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        setSearchTerm(params.get('q') || '');
    }, [location.search]);

    const loadDoctors = async () => {
        try {
            const { data } = await fetchDoctors();
            setDoctors(data);
        } catch (err) {
            setToast({ message: 'Failed to load physicians', type: 'error' });
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to remove this physician from the directory?')) {
            try {
                await deleteDoctor(id);
                setToast({ message: 'Physician profile removed successfully', type: 'success' });
                loadDoctors();
            } catch (err) {
                setToast({ message: 'Error removing physician', type: 'error' });
            }
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();

        const payload = {
            ...newDoctor,
            name: newDoctor.name.trim(),
            email: newDoctor.email.trim().toLowerCase(),
            experience: Number(newDoctor.experience),
            fees: Number(newDoctor.fees),
        };

        try {
            await createDoctor(payload);
            setToast({ message: 'New physician profile created!', type: 'success' });
            setShowModal(false);
            setNewDoctor({ name: '', email: '', phoneNumber: '', specialization: '', experience: '', fees: '', qualification: '' });
            loadDoctors();
        } catch (err) {
            const message = err.response?.data?.message
                || (err.request ? 'Unable to reach server. Is the backend running?' : err.message)
                || 'Verification failed';
            setToast({ message, type: 'error' });
        }
    };

    const openEdit = (doctor) => {
        setEditDoctor(doctor);
        setEditForm({
            specialization: doctor.specialization,
            experience: doctor.experience,
            fees: doctor.fees,
            qualification: doctor.qualification
        });
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const payload = {
                ...editForm,
                experience: Number(editForm.experience),
                fees: Number(editForm.fees),
            };
            const { data } = await updateDoctor(editDoctor._id, payload);
            setDoctors(prev => prev.map(d => d._id === data._id ? { ...d, ...data } : d));
            setEditDoctor(null);
            setToast({ message: 'Physician profile updated successfully', type: 'success' });
        } catch (err) {
            const message = err.response?.data?.message
                || (err.request ? 'Unable to reach server. Is the backend running?' : err.message)
                || 'Update failed';
            setToast({ message, type: 'error' });
        } finally {
            setSaving(false);
        }
    };


    const normalizedSearch = searchTerm.trim().toLowerCase();

    const filteredDoctors = doctors.filter(dr => {
        if (!normalizedSearch) return true;
        const name = (dr.user?.name || '').toLowerCase();
        const email = (dr.user?.email || '').toLowerCase();
        const specialization = (dr.specialization || '').toLowerCase();
        const id = (dr._id || '').toLowerCase();
        const experience = String(dr.experience || '').toLowerCase();
        const fees = String(dr.fees || '').toLowerCase();

        return (
            name.includes(normalizedSearch) ||
            email.includes(normalizedSearch) ||
            specialization.includes(normalizedSearch) ||
            id.includes(normalizedSearch) ||
            experience.includes(normalizedSearch) ||
            fees.includes(normalizedSearch)
        );
    });

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-[#0f3b5f] rounded-2xl flex items-center justify-center p-4 shadow-xl shadow-blue-900/10">
                        <img src={assets.doctor_icon} className="w-full h-full object-contain brightness-0 invert" alt="Doctors" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Medical Directory</h2>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[3px] mt-2">Manage clinic physicians and specialists</p>
                    </div>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-[#d32f2f] to-[#b71c1c] text-white rounded-[20px] font-black text-[10px] uppercase tracking-widest hover:shadow-xl hover:shadow-red-500/20 active:scale-95 transition-all"
                >
                    <img src={assets.add_icon} className="w-5 h-5 brightness-0 invert" alt="Add" /> Add New Doctor
                </button>
            </div>

            {/* Search & Stats Bar */}
            <div className="bg-white p-6 rounded-[35px] shadow-sm border border-gray-100 flex flex-wrap gap-8 items-center justify-between">
                <div className="relative flex-1 max-w-xl">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                    <input
                        type="text"
                        placeholder="Search by name or specialization..."
                        className="w-full pl-14 pr-6 py-4 bg-gray-50 border border-transparent rounded-2xl text-[11px] font-bold uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-[#0f3b5f]/5 focus:border-[#0f3b5f]/10 transition-all placeholder:text-gray-300"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-10 px-6">
                    <div className="text-center">
                        <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-1">Total Staff</p>
                        <p className="text-xl font-black text-gray-900">{doctors.length}</p>
                    </div>
                </div>
            </div>

            {/* Doctors Table */}
            <div className="bg-white rounded-[45px] shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto p-4">
                    <table className="w-full text-left">
                        <thead className="bg-white text-[9px] uppercase text-gray-300 font-black tracking-[3px]">
                            <tr>
                                <th className="px-10 py-6">Medical Specialist</th>
                                <th className="px-10 py-6">Expertise Focus</th>
                                <th className="px-10 py-6 text-center">Clinical Tenure</th>
                                <th className="px-10 py-6">Cons. Fee</th>
                                <th className="px-10 py-6 text-center">Manage</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredDoctors.length > 0 ? (
                                filteredDoctors.map(dr => (
                                    <tr key={dr._id} className="hover:bg-blue-50/20 transition-all group">
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-6">
                                                <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-white text-[#0f3b5f] rounded-[22px] flex items-center justify-center font-black text-xl border border-blue-100 shadow-xl shadow-gray-100 group-hover:scale-105 transition-transform overflow-hidden relative">
                                                    {dr.user?.name?.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-black text-gray-800 text-lg tracking-tight italic">Dr. {dr.user?.name}</p>
                                                    <p className="text-[10px] text-gray-300 font-black uppercase tracking-widest mt-1">ID: #{dr._id.slice(-6)}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-3">
                                                <div className="w-2 h-2 rounded-full bg-[#0f3b5f]"></div>
                                                <span className="text-[10px] font-black uppercase tracking-[2px] text-gray-700 italic">
                                                    {dr.specialization}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8 text-center">
                                            <p className="text-sm font-black text-gray-600 italic">{dr.experience} Years</p>
                                            <p className="text-[9px] text-gray-300 font-black uppercase tracking-widest mt-1">Practice</p>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex items-baseline gap-1">
                                                <span className="text-[10px] font-black text-gray-400">₹</span>
                                                <span className="font-black text-gray-900 text-2xl tracking-tighter">{dr.fees.toLocaleString('en-IN')}</span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex items-center justify-center gap-4">
                                                <button
                                                    onClick={() => openEdit(dr)}
                                                    className="p-4 text-gray-300 hover:text-[#0f3b5f] hover:bg-blue-50 rounded-2xl transition-all border border-gray-100 hover:border-blue-100 shadow-sm"
                                                    title="Edit Doctor"
                                                >
                                                    <Edit2 size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(dr._id)}
                                                    className="p-4 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all border border-gray-100 hover:border-red-100 shadow-sm"
                                                ><Trash2 size={18} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-10 py-24 text-center">
                                        <div className="flex flex-col items-center opacity-20 outline-none select-none">
                                            <Search size={48} className="mb-4" />
                                            <p className="text-[10px] font-black uppercase tracking-[4px]">No Specialists Found</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-blue-900/10 backdrop-blur-xl flex items-start justify-center p-4 z-[100] animate-in fade-in duration-500 overflow-y-auto">
                    <div className="bg-white rounded-[50px] w-full max-w-2xl p-10 md:p-16 shadow-[0_0_100px_rgba(15,59,95,0.15)] border border-white animate-in zoom-in-95 duration-500 relative overflow-hidden my-8">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-[100px] -mr-32 -mt-32 opacity-50"></div>

                        <div className="flex justify-between items-center mb-12 relative z-10">
                            <div className="flex items-center gap-4">
                                <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 shadow-sm">
                                    <img src={assets.add_icon} className="w-8 h-8" alt="Add" />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-black text-gray-900 flex items-center uppercase tracking-tight italic">
                                        Add New Doctor
                                    </h3>
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[3px] mt-2">Doctor profile creation</p>
                                </div>
                            </div>
                            <button onClick={() => setShowModal(false)} className="w-14 h-14 flex items-center justify-center rounded-[20px] bg-gray-50 text-gray-400 hover:bg-gray-100 transition-all border border-gray-100 shadow-sm hover:scale-95"><X size={20} /></button>
                        </div>

                        <div className="bg-blue-50 p-8 rounded-[35px] border border-blue-100 mb-12 flex items-start space-x-6 relative z-10">
                            <div className="p-4 bg-white rounded-2xl shadow-xl shadow-blue-200/20">
                                <Activity className="text-[#0f3b5f]" size={20} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-[#0f3b5f] uppercase tracking-[3px] mb-2 leading-none">Account Required</p>
                                <p className="text-xs text-blue-800 font-bold leading-relaxed italic">
                                    The doctor must have an active platform account with the "Doctor" role before they can be added.
                                </p>
                            </div>
                        </div>

                        <form onSubmit={handleCreate} className="space-y-10 relative z-10">
                            <div className="space-y-3">
                                <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[4px] ml-1">
                                    <ChevronRight size={12} className="text-[#d32f2f]" /> Doctor Name
                                </label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Full Name..."
                                    className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[25px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white focus:ring-[15px] focus:ring-[#0f3b5f]/5 transition-all shadow-inner"
                                    value={newDoctor.name}
                                    onChange={(e) => setNewDoctor({ ...newDoctor, name: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-10">
                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[4px] ml-1">
                                        <ChevronRight size={12} className="text-[#d32f2f]" /> Email Address
                                    </label>
                                    <input
                                        type="email"
                                        required
                                        placeholder="Doctor's Email..."
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[25px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white focus:ring-[15px] focus:ring-[#0f3b5f]/5 transition-all shadow-inner"
                                        value={newDoctor.email}
                                        onChange={(e) => setNewDoctor({ ...newDoctor, email: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[4px] ml-1">
                                        <ChevronRight size={12} className="text-[#d32f2f]" /> Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        required
                                        placeholder="Contact Number..."
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[25px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white focus:ring-[15px] focus:ring-[#0f3b5f]/5 transition-all shadow-inner"
                                        value={newDoctor.phoneNumber}
                                        onChange={(e) => setNewDoctor({ ...newDoctor, phoneNumber: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-10">
                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[4px] ml-1">
                                        <Briefcase size={14} className="text-[#0f3b5f]" /> Speciality
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Cardiology"
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[25px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white focus:ring-[15px] focus:ring-[#0f3b5f]/5 transition-all shadow-inner"
                                        value={newDoctor.specialization}
                                        onChange={(e) => setNewDoctor({ ...newDoctor, specialization: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[4px] ml-1">
                                        <GraduationCap size={16} className="text-[#0f3b5f]" /> Years of Experience
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        placeholder="Years"
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[25px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white focus:ring-[15px] focus:ring-[#0f3b5f]/5 transition-all shadow-inner"
                                        value={newDoctor.experience}
                                        onChange={(e) => setNewDoctor({ ...newDoctor, experience: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-10">
                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[4px] ml-1">
                                        <Banknote size={16} className="text-[#d32f2f]" /> Consultation Fees
                                    </label>
                                    <input
                                        type="number"
                                        required
                                        placeholder="₹0.00"
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[25px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white focus:ring-[15px] focus:ring-[#0f3b5f]/5 transition-all shadow-inner"
                                        value={newDoctor.fees}
                                        onChange={(e) => setNewDoctor({ ...newDoctor, fees: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[4px] ml-1">
                                        <ChevronRight size={12} className="text-[#0f3b5f]" /> Qualification
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. MBBS, MD"
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[25px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white focus:ring-[15px] focus:ring-[#0f3b5f]/5 transition-all shadow-inner"
                                        value={newDoctor.qualification}
                                        onChange={(e) => setNewDoctor({ ...newDoctor, qualification: e.target.value })}
                                    />
                                </div>
                            </div>

                            <button type="submit" className="w-full py-6 bg-gradient-to-r from-[#0f3b5f] to-[#1a5a8a] text-white rounded-[25px] font-black text-[11px] uppercase tracking-[6px] hover:shadow-[0_20px_40px_rgba(15,59,95,0.3)] transition-all mt-8 transform active:scale-[0.98] shadow-2xl shadow-blue-200">
                                Commit Profile Verification
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* ── Edit Doctor Modal ── */}
            {editDoctor && (
                <div className="fixed inset-0 bg-blue-900/10 backdrop-blur-xl flex items-center justify-center p-4 z-[100] animate-in fade-in duration-300">
                    <div className="bg-white rounded-[50px] w-full max-w-md p-10 shadow-[0_0_100px_rgba(15,59,95,0.15)] border border-white animate-in zoom-in-95 duration-300 relative">
                        <button onClick={() => setEditDoctor(null)} className="absolute top-8 right-8 p-3 text-gray-400 hover:text-red-500 transition-all">
                            <X size={20} />
                        </button>

                        <div className="mb-10">
                            <h3 className="text-xl font-black text-[#0f3b5f] uppercase tracking-tight italic">Edit Physician Profile</h3>
                            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[3px] mt-2">Update {editDoctor.user?.name}'s details</p>
                        </div>

                        <form onSubmit={handleEditSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Specialization</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. Cardiology"
                                    value={editForm.specialization}
                                    onChange={(e) => setEditForm({ ...editForm, specialization: e.target.value })}
                                    className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-[12px] font-bold focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Years of Experience</label>
                                <input
                                    type="number"
                                    required
                                    placeholder="Years"
                                    value={editForm.experience}
                                    onChange={(e) => setEditForm({ ...editForm, experience: e.target.value })}
                                    className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-[12px] font-bold focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Consultation Fees (₹)</label>
                                <input
                                    type="number"
                                    required
                                    placeholder="₹0.00"
                                    value={editForm.fees}
                                    onChange={(e) => setEditForm({ ...editForm, fees: e.target.value })}
                                    className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-[12px] font-bold focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Qualification</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="e.g. MBBS, MD"
                                    value={editForm.qualification}
                                    onChange={(e) => setEditForm({ ...editForm, qualification: e.target.value })}
                                    className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-[12px] font-bold focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={saving}
                                className="w-full py-5 bg-[#0f3b5f] text-white rounded-[20px] font-black text-[10px] uppercase tracking-[3px] shadow-2xl shadow-blue-900/20 hover:bg-[#d32f2f] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 mt-4"
                            >
                                {saving ? 'Updating...' : 'Update Profile'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageDoctors;
