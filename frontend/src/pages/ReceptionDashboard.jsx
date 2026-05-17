import React, { useState, useEffect } from 'react';
import { fetchAppointments, approveAppointment, cancelAppointment } from '../services/api';
import { Calendar, Clock, User, CheckCircle, XCircle, Activity, Search, Filter, MoreVertical, Plus } from 'lucide-react';
import Toast from '../components/Toast';

const ReceptionDashboard = () => {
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
            const { data } = await fetchAppointments();
            setAppointments(data);
        } catch (err) {
            setToast({ message: 'Action failed', type: 'error' });
        }
    };

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase italic underline decoration-[6px] decoration-[#0f3b5f]/10 underline-offset-8">Front Desk Ops</h2>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[3px] mt-2">Patient Intake & Scheduling Control</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center bg-white border border-gray-100 rounded-2xl px-5 py-3 shadow-sm group hover:border-[#0f3b5f]/30 transition-all">
                        <Search size={16} className="text-gray-300 mr-3 group-hover:text-[#0f3b5f]" />
                        <input type="text" placeholder="Patient search..." className="bg-transparent border-none outline-none text-[10px] font-black uppercase tracking-widest text-gray-500 w-44" />
                    </div>
                    <button className="flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-[#0f3b5f] to-[#1a5a8a] text-white rounded-[20px] font-black text-[10px] uppercase tracking-widest hover:shadow-xl hover:shadow-blue-100 transition-all hover:-translate-y-0.5 active:translate-y-0">
                        <Plus size={18} /> New Intake
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-[45px] shadow-[0_4px_40px_rgba(0,0,0,0.02)] border border-gray-100 overflow-hidden group">
                <div className="px-12 py-10 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
                    <div>
                        <h3 className="font-black text-gray-800 uppercase tracking-[4px] text-xs">Awaiting Triage</h3>
                        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mt-1">Status verification required</p>
                    </div>
                    <button className="p-3 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-[#d32f2f] hover:border-[#d32f2f]/30 transition-all">
                        <Filter size={18} />
                    </button>
                </div>
                <div className="overflow-x-auto p-2">
                    <table className="w-full text-left">
                        <thead className="text-[9px] uppercase text-gray-300 font-black tracking-[3px]">
                            <tr>
                                <th className="px-10 py-8">Visitor</th>
                                <th className="px-10 py-8">Assigned Specialist</th>
                                <th className="px-10 py-8">Timeline</th>
                                <th className="px-10 py-8 text-center">Status</th>
                                <th className="px-10 py-8"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {appointments.filter(a => a.status === 'pending').map((appt) => (
                                <tr key={appt._id} className="hover:bg-blue-50/20 transition-all group/row">
                                    <td className="px-10 py-8">
                                        <div className="flex items-center gap-5">
                                            <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center font-black text-[#0f3b5f] group-hover/row:scale-110 transition-transform">
                                                {appt.patient?.name?.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-black text-gray-800 tracking-tight text-base">{appt.patient?.name}</p>
                                                <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest">PATID-{(appt.patient?._id || '000').slice(-6)}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-10 py-8">
                                        <p className="text-xs font-black text-gray-700 italic">Dr. {appt.doctor?.user?.name}</p>
                                        <p className="text-[9px] text-[#d32f2f] font-black uppercase tracking-widest mt-0.5">{appt.doctor?.specialization}</p>
                                    </td>
                                    <td className="px-10 py-8">
                                        <div className="flex items-center text-xs font-bold text-gray-600">
                                            <Calendar size={14} className="mr-2 text-[#0f3b5f]" /> 
                                            {new Date(appt.appointmentDate).toLocaleDateString()}
                                        </div>
                                        <div className="flex items-center text-[10px] text-gray-300 font-black uppercase tracking-widest mt-1">
                                            <Clock size={12} className="mr-2" /> 10:30 AM
                                        </div>
                                    </td>
                                    <td className="px-10 py-8 text-center">
                                        <span className="px-6 py-2 bg-yellow-50 text-yellow-600 border border-yellow-100 rounded-xl text-[8px] font-black uppercase tracking-[2px]">Verification Pending</span>
                                    </td>
                                    <td className="px-10 py-8 text-right">
                                        <div className="flex items-center justify-end gap-3 translate-x-4 opacity-0 group-hover/row:opacity-100 group-hover/row:translate-x-0 transition-all">
                                            <button onClick={() => handleAction(appt._id, 'approve')} className="p-2.5 bg-white border border-gray-100 rounded-xl text-green-500 hover:bg-green-50 hover:border-green-200 transition-all shadow-sm">
                                                <CheckCircle size={18} />
                                            </button>
                                            <button onClick={() => handleAction(appt._id, 'cancel')} className="p-2.5 bg-white border border-gray-100 rounded-xl text-red-500 hover:bg-red-50 hover:border-red-200 transition-all shadow-sm">
                                                <XCircle size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {appointments.filter(a => a.status === 'pending').length === 0 && (
                                <tr>
                                    <td colSpan="5" className="px-10 py-24 text-center">
                                        <div className="flex flex-col items-center opacity-10">
                                            <Activity size={64} className="mb-6" />
                                            <p className="text-[11px] font-black uppercase tracking-[6px]">Queue Is Synchronized</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ReceptionDashboard;
