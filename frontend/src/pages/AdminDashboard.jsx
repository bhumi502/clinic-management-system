import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchDoctors, fetchAppointments } from '../services/api';
import { Plus, Search, Filter, MoreVertical, UserCheck, Calendar } from 'lucide-react';
import { assets } from '../assets/assets';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState({ doctors: 0, patients: 0, appointments: 0 });
    const [recentAppointments, setRecentAppointments] = useState([]);

    useEffect(() => {
        const loadData = async () => {
            try {
                const { data: doctors } = await fetchDoctors();
                const { data: appts } = await fetchAppointments();
                setStats({
                    doctors: doctors.length,
                    patients: new Set(appts.map(a => a.patient?._id)).size,
                    appointments: appts.length
                });
                setRecentAppointments(appts.slice(0, 6));
            } catch (err) {
                console.error(err);
            }
        };
        loadData();
    }, []);

    const statCards = [
        { name: 'Medical Staff', value: stats.doctors, icon: assets.doctor_icon, color: 'text-white', bg: 'bg-[#0f3b5f]', trend: '+2' },
        { name: 'Total Patients', value: stats.patients, icon: assets.patients_icon, color: 'text-white', bg: 'bg-[#d32f2f]', trend: '+14' },
        { name: 'Daily Appointments', value: stats.appointments, icon: assets.appointments_icon, color: 'text-white', bg: 'bg-green-500', trend: '+5' },
    ];

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Clinic Operations</h2>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[3px] mt-2">Daily management dashboard</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center bg-white border border-gray-100 rounded-2xl px-4 py-2.5 shadow-sm">
                        <Search size={16} className="text-gray-300 mr-3" />
                        <input type="text" placeholder="Quick search..." className="bg-transparent border-none outline-none text-[10px] font-bold uppercase tracking-widest text-gray-500 w-40" />
                    </div>
                    <button 
                        onClick={() => navigate('/manage-patients')}
                        className="flex items-center gap-3 px-8 py-3 bg-[#d32f2f] text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-[#b71c1c] transition-all shadow-xl shadow-red-100"
                    >
                        <Plus size={16} /> New Record
                    </button>
                </div>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {statCards.map((card) => (
                    <div 
                        key={card.name} 
                        className="bg-white p-10 rounded-[40px] shadow-sm border border-transparent hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-500/5 transition-all group overflow-hidden relative text-center"
                        onClick={card.name === 'Total Patients' ? () => navigate('/manage-patients') : undefined}
                        style={card.name === 'Total Patients' ? { cursor: 'pointer' } : {}}
                    >
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-full blur-2xl -mr-12 -mt-12 group-hover:bg-blue-50 transition-colors"></div>
                        <div className="relative z-10 flex flex-col items-center">
                            <div className={`p-5 rounded-[25px] ${card.bg} mb-8 shadow-xl shadow-gray-100 group-hover:scale-110 transition-transform flex items-center justify-center`}>
                                <img src={card.icon} className="w-8 h-8 object-contain brightness-0 invert" alt={card.name} />
                            </div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] leading-none mb-3">{card.name}</p>
                            <div className="flex items-baseline gap-2">
                                <p className="text-4xl font-black text-gray-900 tracking-tighter">{card.value}</p>
                                <span className="text-[9px] font-black text-green-500 uppercase tracking-widest">{card.trend}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Appointments Table */}
            <div className="bg-white rounded-[45px] shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-12 py-10 border-b border-gray-50 flex justify-between items-center bg-gray-50/30">
                    <div>
                        <h3 className="font-black text-gray-900 uppercase tracking-[4px] text-xs">Clinical Appointments</h3>
                        <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1">Real-time patient flow</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="p-3 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-[#d32f2f] transition-all">
                            <Filter size={16} />
                        </button>
                        <button 
                            onClick={() => navigate('/appointments')}
                            className="text-[10px] text-white bg-[#0f3b5f] px-8 py-3 rounded-xl font-black uppercase tracking-widest transition-all hover:bg-[#0a2944] shadow-lg shadow-blue-100"
                        >
                            See all visits
                        </button>
                    </div>
                </div>
                <div className="overflow-x-auto p-4">
                    <table className="w-full text-left">
                        <thead className="bg-white text-[9px] uppercase text-gray-300 font-black tracking-[3px]">
                            <tr>
                                <th className="px-10 py-6">Patient Member</th>
                                <th className="px-10 py-6">Medical Specialist</th>
                                <th className="px-10 py-6">Scheduled Date</th>
                                <th className="px-10 py-6 text-center">Status</th>
                                <th className="px-10 py-6"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 text-sm">
                            {recentAppointments.length > 0 ? (
                                recentAppointments.map((appt) => (
                                    <tr key={appt._id} className="hover:bg-blue-50/20 transition-all group">
                                    <td className="px-10 py-8 cursor-pointer text-blue-600 hover:underline" onClick={() => navigate(`/manage-patients?patientId=${appt.patient?._id}`)}>
                                        <p className="font-black text-gray-800 text-base tracking-tight">{appt.patient?.name}</p>
                                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">#{appt.patient?._id?.slice(-6)}</p>
                                    </td>
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-[#0f3b5f] border border-gray-100">
                                                    <UserCheck size={18} />
                                                </div>
                                                <div>
                                                    <p className="font-black text-gray-700 italic">Dr. {appt.doctor?.user?.name}</p>
                                                    <p className="text-[9px] text-[#d32f2f] font-black uppercase tracking-widest mt-0.5">{appt.doctor?.specialization}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <p className="text-xs font-black text-gray-600 italic">{new Date(appt.appointmentDate).toLocaleDateString(undefined, { weekday: 'short', month: 'long', day: 'numeric' })}</p>
                                            <p className="text-[10px] text-gray-300 font-black uppercase tracking-[2px] mt-1">10:30 AM</p>
                                        </td>
                                        <td className="px-10 py-8 text-center font-black">
                                            <span className={`px-6 py-2.5 rounded-xl text-[9px] uppercase tracking-[2.5px] border ${
                                                appt.status === 'approved' ? 'bg-green-50 text-green-500 border-green-100 shadow-sm shadow-green-100' : 
                                                appt.status === 'pending' ? 'bg-yellow-50 text-yellow-600 border-yellow-100' : 
                                                'bg-red-50 text-red-500 border-red-100'
                                            }`}>
                                                {appt.status}
                                            </span>
                                        </td>
                                        <td className="px-10 py-8 text-right">
                                            <button className="p-3 text-gray-200 hover:text-gray-400 transition-all">
                                                <MoreVertical size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="px-10 py-20 text-center">
                                        <div className="flex flex-col items-center opacity-20 outline-none select-none">
                                            <Calendar size={48} className="mb-4" />
                                            <p className="text-[10px] font-black uppercase tracking-[4px]">No Clinical Activity Found</p>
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

export default AdminDashboard;
