import React, { useState, useEffect } from 'react';
import { fetchAppointments, fetchBills, fetchNotifications } from '../services/api';
import { Calendar, CreditCard, Bell, Activity, User, MapPin, Mail, Phone, FileText, Download, Edit2, Printer, Plus } from 'lucide-react';
import { assets } from '../assets/assets';
import EditProfileModal from '../components/EditProfileModal';

const PatientDashboard = () => {
    const [appointments, setAppointments] = useState([]);
    const [bills, setBills] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [activeTab, setActiveTab] = useState('future');
    const [userInfo, setUserInfo] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('userInfo')) || {};
        } catch (e) {
            return {};
        }
    });
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    useEffect(() => {
        const load = async () => {
            try {
                const { data: appts } = await fetchAppointments();
                const { data: bls } = await fetchBills();
                const { data: notifs } = await fetchNotifications();
                setAppointments(appts);
                setBills(bls);
                setNotifications(notifs);
            } catch (err) {
                console.error(err);
            }
        };
        load();
    }, []);

    const futureVisits = appointments.filter(a => new Date(a.appointmentDate) >= new Date());
    const pastVisits = appointments.filter(a => new Date(a.appointmentDate) < new Date());

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <EditProfileModal 
                isOpen={isEditModalOpen} 
                onClose={() => setIsEditModalOpen(false)} 
                userInfo={userInfo} 
                onUpdate={setUserInfo} 
            />
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-gray-100">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Patient Profile</h2>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[3px] mt-1">Personal Health Dashboard</p>
                </div>
                <div className="flex items-center gap-4">
                    <button onClick={() => setIsEditModalOpen(true)} className="flex items-center gap-3 px-8 py-2.5 bg-[#d32f2f] text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#b71c1c] transition-all shadow-lg shadow-red-100 active:scale-95">
                        <Edit2 size={16} /> Edit
                    </button>
                </div>
            </div>

            {/* Top Grid - Profile Information */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* 1. Profile Summary Card */}
                <div className="bg-white rounded-[35px] border border-gray-100 shadow-sm p-10 flex flex-col items-center text-center relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-blue-100/50 transition-colors"></div>
                    <div className="w-32 h-32 rounded-[40px] bg-gradient-to-br from-blue-50 to-white flex items-center justify-center border-4 border-white shadow-xl mb-6 relative z-10 overflow-hidden">
                        {userInfo?.profilePhoto ? (
                            <img src={userInfo.profilePhoto} alt={userInfo.name} className="w-full h-full object-cover" />
                        ) : (
                            <User size={60} strokeWidth={1} className="text-[#0f3b5f]" />
                        )}
                    </div>
                    <h3 className="text-2xl font-black text-gray-800 tracking-tight leading-tight">{userInfo?.name}</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[2px] mt-2 mb-6">Patient ID: #PAT-{(userInfo?._id || '000').slice(-3)}</p>
                    
                    <div className="w-full space-y-4 pt-6 border-t border-gray-50">
                        <div className="flex items-center gap-3 text-gray-500">
                            <Phone size={14} className="text-[#0f3b5f]" />
                            <span className="text-[11px] font-medium">{userInfo?.phoneNumber || 'Not provided'}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-500">
                            <Mail size={14} className="text-[#0f3b5f]" />
                            <span className="text-[11px] font-medium truncate w-full">{userInfo?.email}</span>
                        </div>
                    </div>
                </div>

                {/* 2. General Information */}
                <div className="bg-white rounded-[35px] border border-gray-100 shadow-sm p-10 relative group">
                    <div className="flex items-center justify-between mb-10">
                        <h3 className="text-[11px] font-black uppercase tracking-[3px] text-gray-400">General Information</h3>
                        <Edit2 size={12} className="text-gray-300 cursor-pointer hover:text-[#d32f2f]" onClick={() => setIsEditModalOpen(true)} />
                    </div>
                    <div className="space-y-8">
                        <div>
                            <p className="text-[9px] font-black uppercase tracking-widest text-gray-300 mb-1">Date of Birth</p>
                            <p className="text-xs font-bold text-gray-700 italic">{userInfo?.dateOfBirth ? new Date(userInfo.dateOfBirth).toLocaleDateString() : 'Not provided'}</p>
                        </div>
                        <div>
                            <p className="text-[9px] font-black uppercase tracking-widest text-gray-300 mb-1">Address</p>
                            <p className="text-xs font-bold text-gray-700 italic">{userInfo?.address || 'Not provided'}</p>
                        </div>
                        <div>
                            <p className="text-[9px] font-black uppercase tracking-widest text-gray-300 mb-1">Registration Date</p>
                            <p className="text-xs font-bold text-gray-700 italic">{userInfo?.createdAt ? new Date(userInfo.createdAt).toLocaleDateString(undefined, { weekday: 'short', month: 'long', day: 'numeric'}) : 'Not available'}</p>
                        </div>
                    </div>
                </div>

                {/* 3. Anamnesis / Medical History */}
                <div className="bg-white rounded-[35px] border border-gray-100 shadow-sm p-10 relative group">
                    <div className="flex items-center justify-between mb-10">
                        <h3 className="text-[11px] font-black uppercase tracking-[3px] text-gray-400">Anamnesis</h3>
                        <Edit2 size={12} className="text-gray-300 cursor-pointer hover:text-[#d32f2f]" onClick={() => setIsEditModalOpen(true)} />
                    </div>
                    <div className="space-y-8">
                        <div className="flex justify-between items-start border-b border-gray-50 pb-4">
                            <p className="text-[9px] font-black uppercase tracking-widest text-gray-300">Allergies</p>
                            <p className="text-xs font-bold text-[#d32f2f] text-right">{userInfo?.allergies || 'None reported'}</p>
                        </div>
                        <div className="flex justify-between items-start border-b border-gray-50 pb-4">
                            <p className="text-[9px] font-black uppercase tracking-widest text-gray-300">Chronic diseases</p>
                            <p className="text-xs font-bold text-gray-700 text-right">{userInfo?.chronicDiseases || 'None reported'}</p>
                        </div>
                        <div className="flex justify-between items-start border-b border-gray-50 pb-4">
                            <p className="text-[9px] font-black uppercase tracking-widest text-gray-300">Blood type</p>
                            {userInfo?.bloodType ? (
                                <p className="text-xs font-black text-red-400 bg-red-50 px-2.5 py-1 rounded-lg">{userInfo.bloodType}</p>
                            ) : (
                                <p className="text-xs font-bold text-gray-400">Unknown</p>
                            )}
                        </div>
                        <div className="flex justify-between items-start">
                            <p className="text-[9px] font-black uppercase tracking-widest text-gray-300">Past illnesses</p>
                            <p className="text-xs font-bold text-gray-700 text-right italic">{userInfo?.pastIllnesses || 'None reported'}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Section - Tabbed Content & Records */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Main Tabs Area */}
                <div className="lg:col-span-3 space-y-6">
                    <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden min-h-[500px] flex flex-col">
                        <div className="flex border-b border-gray-100 px-8 py-2">
                            {[
                                { id: 'future', label: `Future visits (${futureVisits.length})` },
                                { id: 'past', label: `Past visits (${pastVisits.length})` },
                                { id: 'treatments', label: 'Planned treatments' }
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-6 py-6 text-[10px] font-black uppercase tracking-[2.5px] relative transition-all ${
                                        activeTab === tab.id ? 'text-[#d32f2f]' : 'text-gray-300 hover:text-gray-500'
                                    }`}
                                >
                                    {tab.label}
                                    {activeTab === tab.id && (
                                        <div className="absolute bottom-[-2px] left-6 right-6 h-1 bg-[#d32f2f] rounded-full"></div>
                                    )}
                                </button>
                            ))}
                        </div>
                        
                        <div className="flex-1 p-8">
                             {activeTab === 'future' && (
                                 <div className="space-y-6">
                                     {futureVisits.length === 0 ? (
                                         <div className="h-64 flex flex-col items-center justify-center opacity-30 select-none text-center">
                                              <img src={assets.appointments_icon} className="w-24 h-24 mb-6 opacity-40 brightness-0" alt="No visits" />
                                              <p className="text-[10px] font-black uppercase tracking-[3px]">No Scheduled Visits</p>
                                         </div>
                                     ) : (
                                         futureVisits.map(appt => (
                                             <div key={appt._id} className="p-8 rounded-[30px] border border-gray-100 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-500/5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-8 group">
                                                 <div className="flex items-center gap-8">
                                                     <div className="bg-blue-50/50 p-5 rounded-[25px] border border-blue-100 text-[#0f3b5f] text-center min-w-[100px] group-hover:bg-white transition-all shadow-inner">
                                                          <p className="text-[10px] font-black uppercase tracking-[3px] opacity-70 mb-1">{new Date(appt.appointmentDate).toLocaleDateString('default', { month: 'short', day: 'numeric'})}</p>
                                                          <p className="text-xl font-black">10:30</p>
                                                     </div>
                                                     <div>
                                                          <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1">Doctor</p>
                                                          <p className="text-lg font-black text-gray-800 italic">Dr. {appt.doctor?.user?.name || 'Assigned soon'}</p>
                                                          <p className="text-[10px] font-bold text-[#d32f2f] mt-1">{appt.doctor?.specialization}</p>
                                                     </div>
                                                 </div>
                                                 <div className="flex items-center gap-6">
                                                     <span className={`px-5 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest border ${
                                                         appt.status === 'approved' ? 'bg-green-50 text-green-500 border-green-100 shadow-sm' : 'bg-yellow-50 text-yellow-600 border-yellow-100'
                                                     }`}>
                                                         {appt.status}
                                                     </span>
                                                     <button className="p-3 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                                                         <Plus size={20} className="rotate-45" />
                                                     </button>
                                                 </div>
                                             </div>
                                         ))
                                     )}
                                 </div>
                             )}
                             {activeTab === 'past' && <p className="p-10 text-[10px] font-black uppercase tracking-widest text-gray-300 italic">Historical records loading...</p>}
                             {activeTab === 'treatments' && <p className="p-10 text-[10px] font-black uppercase tracking-widest text-gray-300 italic">Treatment plan coming soon.</p>}
                        </div>
                    </div>
                </div>

                {/* Side Content Area - Files & Notes */}
                <div className="space-y-8">
                    {/* Files Section */}
                    <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm p-8">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-[11px] font-black uppercase tracking-[3px] text-gray-800">Files</h3>
                            <button className="text-[9px] font-black uppercase tracking-widest text-[#d32f2f] transition-all hover:scale-105">Download</button>
                        </div>
                        <div className="space-y-5">
                            {[
                                { name: 'Check Up Result.pdf', size: '123kb' },
                                { name: 'Blood Test Sept.pdf', size: '245kb' },
                                { name: 'X-Ray Scan.jpg', size: '1.2mb' }
                            ].map(file => (
                                <div key={file.name} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl border border-transparent hover:border-blue-50 hover:bg-white transition-all group">
                                    <div className="flex items-center gap-4">
                                        <div className="text-gray-300 group-hover:text-[#0f3b5f] transition-colors">
                                            <FileText size={20} />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-bold text-gray-700 truncate w-32">{file.name}</p>
                                            <p className="text-[8px] text-gray-300 font-black uppercase">{file.size}</p>
                                        </div>
                                    </div>
                                    <Download size={14} className="text-gray-300 group-hover:text-[#d32f2f] cursor-pointer" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Notes Section */}
                    <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm p-8">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-[11px] font-black uppercase tracking-[3px] text-gray-800">Notes</h3>
                            <button className="text-[9px] font-black uppercase tracking-widest text-[#d32f2f] transition-all hover:scale-105">View All</button>
                        </div>
                        <div className="space-y-4">
                            <div className="p-4 bg-blue-50/30 rounded-2xl border border-blue-50">
                                <p className="text-[9px] font-black text-[#d32f2f] uppercase tracking-widest mb-2">31.06.23</p>
                                <p className="text-[11px] text-gray-600 font-medium leading-relaxed">Continue taking vitamins and maintain regular sleep schedule.</p>
                            </div>
                            <div className="p-4 bg-gray-50 rounded-2xl">
                                <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-2">23.06.23</p>
                                <p className="text-[11px] text-gray-400 font-medium leading-relaxed line-clamp-2 italic">Follow-up appointment suggested for next month.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PatientDashboard;
