import React, { useState, useEffect } from 'react';
import { fetchAppointments, approveAppointment, cancelAppointment } from '../services/api';
import { Clock, CheckCircle, XCircle, FileText, User, Calendar, Activity, ChevronRight } from 'lucide-react';
import Toast from '../components/Toast';

const DoctorDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        const load = async () => {
            try {
                const { data } = await fetchAppointments();
                setAppointments(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const handleAction = async (id, action) => {
        try {
            if (action === 'approve') await approveAppointment(id);
            else await cancelAppointment(id);
            
            setToast({ message: `Successfully ${action}d!`, type: 'success' });
            
            // Refresh list
            const { data } = await fetchAppointments();
            setAppointments(data);
        } catch (err) {
            setToast({ message: 'Failed to update status', type: 'error' });
        }
    };

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-6 border-b border-gray-100">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Medical Schedule</h2>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[3px] mt-2">Appointment Review & Verification</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                         {[1,2,3].map(i => (
                             <div key={i} className="w-10 h-10 rounded-2xl border-4 border-white bg-gray-100 flex items-center justify-center text-[#0f3b5f] font-black text-xs shadow-sm shadow-gray-100">
                                 {String.fromCharCode(64 + i)}
                             </div>
                         ))}
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Next 3 Clinical Slots</p>
                </div>
            </div>
            
            {/* Appointments List */}
            <div className="space-y-6">
                {appointments.length === 0 ? (
                    <div className="bg-white p-24 text-center rounded-[45px] border border-gray-100 shadow-sm">
                         <div className="w-24 h-24 bg-blue-50 rounded-[35px] flex items-center justify-center mx-auto mb-8 border border-blue-100 shadow-inner group">
                             <Clock className="text-[#0f3b5f] group-hover:scale-110 transition-transform" size={40} />
                         </div>
                        <h3 className="text-xl font-black text-gray-800 uppercase tracking-tight mb-2">Clear Schedule</h3>
                        <p className="text-[10px] text-gray-300 font-black uppercase tracking-[3px] italic">No patients waiting for verification.</p>
                    </div>
                ) : (
                    appointments.map((appt) => (
                        <div key={appt._id} className="bg-white p-10 rounded-[45px] shadow-sm border border-transparent hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-500/5 transition-all group overflow-hidden relative">
                            {/* Decorative accent */}
                            <div className="absolute top-0 left-0 w-1.5 h-full bg-[#0f3b5f] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
                                <div className="flex items-center gap-8">
                                    <div className="h-24 w-24 rounded-[35px] bg-gradient-to-br from-blue-50 to-white flex items-center justify-center text-[#0f3b5f] font-black text-3xl border border-blue-100 shadow-xl shadow-gray-100 group-hover:scale-105 transition-transform overflow-hidden relative">
                                        {appt.patient?.name?.charAt(0)}
                                    </div>
                                    <div className="space-y-4">
                                        <div>
                                            <p className="text-[9px] text-[#d32f2f] font-black uppercase tracking-[3px] mb-1">Patient Member</p>
                                            <h4 className="text-2xl font-black text-gray-900 tracking-tight leading-tight italic">{appt.patient?.name}</h4>
                                        </div>
                                        <div className="flex items-center gap-10">
                                            <div className="space-y-1">
                                                <p className="text-[9px] text-gray-300 font-black uppercase tracking-widest">Appointment Slot</p>
                                                <div className="flex items-center text-xs font-bold text-gray-600 italic">
                                                    <Calendar size={14} className="mr-2 text-[#0f3b5f]" /> 
                                                    {new Date(appt.appointmentDate).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric'})}
                                                    <span className="mx-2 text-gray-200">|</span>
                                                    <Clock size={14} className="mr-2 text-[#0f3b5f]" /> 
                                                    10:30 AM
                                                </div>
                                            </div>
                                            <div className="space-y-1">
                                                <p className="text-[9px] text-gray-300 font-black uppercase tracking-widest">Consultation Reason</p>
                                                <div className="flex items-center text-xs font-bold text-gray-600 gap-2">
                                                    <Activity size={14} className="text-[#d32f2f]" />
                                                    {appt.reason}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="flex items-center gap-6 pt-8 md:pt-0 border-t md:border-t-0 border-gray-50">
                                    {appt.status === 'pending' && (
                                        <div className="flex items-center gap-4">
                                            <button 
                                                onClick={() => handleAction(appt._id, 'approve')}
                                                className="px-8 py-3.5 bg-green-50 text-green-500 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-green-500 hover:text-white transition-all shadow-sm flex items-center gap-2 border border-green-100"
                                            >
                                                <CheckCircle size={16} /> Finalize Slot
                                            </button>
                                            <button 
                                                onClick={() => handleAction(appt._id, 'cancel')}
                                                className="px-8 py-3.5 bg-red-50 text-red-500 text-[10px] font-black uppercase tracking-widest rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-sm flex items-center gap-2 border border-red-100"
                                            >
                                                <XCircle size={16} /> Decline
                                            </button>
                                        </div>
                                    )}
                                    {appt.status !== 'pending' && (
                                        <div className="flex items-center gap-4">
                                            <span className={`px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[3px] border ${
                                                appt.status === 'approved' ? 'bg-green-50 text-green-500 border-green-100 shadow-sm shadow-green-100/50' : 'bg-red-50 text-red-500 border-red-100'
                                            }`}>
                                                Status: {appt.status}
                                            </span>
                                            <button className="p-4 text-gray-300 hover:text-[#0f3b5f] hover:bg-blue-50 rounded-2xl transition-all border border-gray-100 hover:border-blue-100">
                                                <FileText size={22} strokeWidth={1.5} />
                                            </button>
                                        </div>
                                    )}
                                    <div className="pl-6 border-l border-gray-100 md:block hidden">
                                        <ChevronRight size={24} className="text-gray-100 group-hover:text-blue-100 transition-colors" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default DoctorDashboard;
