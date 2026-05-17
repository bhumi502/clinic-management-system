import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { fetchAppointments, approveAppointment, cancelAppointment } from '../services/api';
import { Calendar, Clock, MapPin, MoreVertical, Plus, ChevronRight, Activity, Search, Filter, CheckCircle, XCircle, User, Trash2 } from 'lucide-react';
import Toast from '../components/Toast';
import HealthRecordModal from '../components/HealthRecordModal';

const Appointments = () => {
    const location = useLocation();
    const [appointments, setAppointments] = useState([]);
    const [toast, setToast] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeMenuId, setActiveMenuId] = useState(null);
    const [selectedPatientId, setSelectedPatientId] = useState(null);
    const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);
    const menuRef = useRef(null);
    const [searchTerm, setSearchTerm] = useState(() => {
        const params = new URLSearchParams(window.location.search);
        return params.get('q') || '';
    });
    const [userInfo] = useState(JSON.parse(localStorage.getItem('userInfo')));

    useEffect(() => {
        const load = async () => {
            try {
                const { data } = await fetchAppointments();
                setAppointments(data);
            } catch (err) {
                setToast({ message: 'Failed to synchronize appointment schedules', type: 'error' });
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setActiveMenuId(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const openHealthRecord = (id) => {
        setSelectedPatientId(id);
        setIsRecordModalOpen(true);
        setActiveMenuId(null);
    };

    const normalizedSearch = searchTerm.trim().toLowerCase();

    const filteredAppointments = appointments.filter(appt => {
        if (!normalizedSearch) return true;

        const doctorName = (appt.doctor?.user?.name || '').toLowerCase();
        const patientName = (appt.patient?.name || '').toLowerCase();
        const status = (appt.status || '').toLowerCase();
        const reason = (appt.reason || '').toLowerCase();
        const id = (appt._id || '').toLowerCase();

        return (
            doctorName.includes(normalizedSearch) ||
            patientName.includes(normalizedSearch) ||
            status.includes(normalizedSearch) ||
            reason.includes(normalizedSearch) ||
            id.includes(normalizedSearch)
        );
    });

    const handleAction = async (id, action) => {
        try {
            if (action === 'approve') {
                await approveAppointment(id);
                setToast({ message: 'Appointment approved successfully', type: 'success' });
            } else if (action === 'cancel') {
                await cancelAppointment(id);
                setToast({ message: 'Appointment cancelled', type: 'success' });
            }
            // Reload appointments
            const { data } = await fetchAppointments();
            setAppointments(data);
        } catch (err) {
            setToast({ message: `Failed to ${action} appointment`, type: 'error' });
        }
    };

    const canManageAppointments = ['admin', 'super_admin'].includes(userInfo?.role);

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <HealthRecordModal 
                isOpen={isRecordModalOpen} 
                onClose={() => setIsRecordModalOpen(false)} 
                patientId={selectedPatientId} 
            />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase italic decoration-[6px] decoration-[#0f3b5f]/20 underline-offset-[12px]">Clinical Engagement</h2>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[3px] mt-6">Monitor and orchestrate clinical session protocols</p>
                </div>

            </div>

            {/* Search & Statistics Cluster */}
            <div className="bg-white p-6 rounded-[35px] shadow-sm border border-gray-100 flex flex-wrap gap-8 items-center justify-between">
                <div className="relative flex-1 max-w-xl">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                    <input 
                        type="text" 
                        placeholder="Search by physician or patient name..." 
                        className="w-full pl-14 pr-6 py-4 bg-gray-50 border border-transparent rounded-2xl text-[11px] font-bold uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-[#0f3b5f]/5 focus:border-[#0f3b5f]/10 transition-all placeholder:text-gray-300"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-10 px-6">
                    <div className="text-center">
                        <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-1">Queue Size</p>
                        <p className="text-xl font-black text-gray-900 tracking-tighter">{appointments.length}</p>
                    </div>
                </div>
            </div>

            {/* Appointments Master Table */}
            <div className="bg-white rounded-[55px] shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto p-4">
                    <table className="w-full text-left">
                        <thead className="bg-white text-[9px] uppercase text-gray-300 font-black tracking-[4px]">
                            <tr>
                                <th className="px-12 py-8">Session Timeline</th>
                                <th className="px-12 py-8">Medical Specialist</th>
                                <th className="px-12 py-8">Patient Entity</th>
                                <th className="px-12 py-8">Clinical Scope</th>
                                <th className="px-12 py-8 text-center">Status</th>
                                <th className="px-12 py-8 text-right">Manage</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredAppointments.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-12 py-32 text-center">
                                        <div className="flex flex-col items-center opacity-20 outline-none select-none">
                                            <Calendar size={64} className="mb-6" />
                                            <p className="text-[11px] font-black uppercase tracking-[6px]">Schedule Database Empty</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filteredAppointments.map(appt => (
                                    <tr key={appt._id} className="hover:bg-blue-50/10 transition-all group">
                                        <td className="px-12 py-10">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 bg-blue-50 rounded-[18px] flex items-center justify-center text-[#0f3b5f] group-hover:scale-110 transition-transform">
                                                    <Calendar size={20} />
                                                </div>
                                                <div>
                                                    <p className="font-black text-gray-800 text-lg tracking-tight italic">{new Date(appt.appointmentDate).toLocaleDateString()}</p>
                                                    <div className="flex items-center mt-1 gap-2">
                                                        <Clock className="text-[#d32f2f]" size={12} />
                                                        <p className="text-[9px] text-gray-400 font-black uppercase tracking-[2px]">{new Date(appt.appointmentDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-12 py-10">
                                            <div className="flex items-center gap-5">
                                                <div className="h-14 w-14 bg-gradient-to-br from-blue-50 to-white text-[#0f3b5f] rounded-[20px] flex items-center justify-center text-sm font-black border border-blue-100 shadow-lg group-hover:bg-white transition-all">
                                                    {appt.doctor?.user?.name?.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-black text-gray-800 leading-tight text-base italic">Dr. {appt.doctor?.user?.name}</p>
                                                    <p className="text-[9px] font-black text-[#d32f2f] uppercase tracking-widest mt-1 italic">{appt.doctor?.specialization}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-12 py-10">
                                            <div className="flex flex-col gap-1">
                                                <span className="font-black text-gray-700 italic">{appt.patient?.name}</span>
                                                <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest">PAT_REF_{appt.patient?._id.slice(-6).toUpperCase()}</span>
                                            </div>
                                        </td>
                                        <td className="px-12 py-10">
                                            <div className="flex items-center gap-3">
                                                <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                                                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest italic">{appt.reason?.slice(0, 24) || "General Protocol"}</p>
                                            </div>
                                        </td>
                                        <td className="px-12 py-10 text-center">
                                            <span className={`px-6 py-2.5 rounded-[12px] text-[10px] font-black uppercase tracking-[3px] border italic ${
                                                appt.status === 'approved' ? 'bg-green-50 text-green-500 border-green-100' : 
                                                appt.status === 'pending' ? 'bg-amber-50 text-amber-500 border-amber-100' : 
                                                'bg-rose-50 text-rose-500 border-rose-100'
                                            }`}>
                                                {appt.status}
                                            </span>
                                        </td>
                                        <td className="px-12 py-10 text-right">
                                            {canManageAppointments && appt.status === 'pending' ? (
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        onClick={() => handleAction(appt._id, 'approve')}
                                                        className="p-3 text-green-500 hover:bg-green-50 rounded-[15px] transition-all border border-transparent hover:border-green-100 shadow-sm hover:shadow-lg group/approve"
                                                        title="Approve Appointment"
                                                    >
                                                        <CheckCircle size={18} className="group-hover/approve:scale-110 transition-transform" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleAction(appt._id, 'cancel')}
                                                        className="p-3 text-red-500 hover:bg-red-50 rounded-[15px] transition-all border border-transparent hover:border-red-100 shadow-sm hover:shadow-lg group/cancel"
                                                        title="Cancel Appointment"
                                                    >
                                                        <XCircle size={18} className="group-hover/cancel:scale-110 transition-transform" />
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="relative flex justify-end">
                                                    <button 
                                                        onClick={() => setActiveMenuId(activeMenuId === appt._id ? null : appt._id)}
                                                        className={`p-4 rounded-[20px] transition-all border border-transparent shadow-sm hover:shadow-xl group/btn ${
                                                            activeMenuId === appt._id ? 'bg-[#0f3b5f] text-white' : 'text-gray-300 hover:text-[#0f3b5f] hover:bg-white'
                                                        }`}
                                                    >
                                                        <MoreVertical size={22} className="group-hover/btn:scale-110 transition-transform" />
                                                    </button>
                                                    
                                                    {activeMenuId === appt._id && (
                                                        <div 
                                                            ref={menuRef}
                                                            className="absolute right-0 top-full mt-2 w-56 bg-white rounded-3xl shadow-[0_20px_50px_rgba(15,59,95,0.15)] border border-gray-100 py-4 z-50 animate-in fade-in zoom-in-95 duration-200"
                                                        >
                                                            <button 
                                                                onClick={() => openHealthRecord(appt.patient?._id)}
                                                                className="w-full flex items-center gap-4 px-6 py-4 text-[10px] font-black uppercase tracking-widest text-[#0f3b5f] hover:bg-blue-50 transition-all text-left"
                                                            >
                                                                <User size={16} /> View Health Record
                                                            </button>
                                                            {appt.status !== 'cancelled' && (
                                                                <button 
                                                                    onClick={() => handleAction(appt._id, 'cancel')}
                                                                    className="w-full flex items-center gap-4 px-6 py-4 text-[10px] font-black uppercase tracking-widest text-rose-500 hover:bg-rose-50 transition-all text-left"
                                                                >
                                                                    <Trash2 size={16} /> Cancel Engagement
                                                                </button>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Appointments;
