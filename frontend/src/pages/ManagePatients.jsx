import React, { useState, useEffect } from 'react';
import { fetchPatients } from '../services/api';
import { Search, Filter, Mail, Phone, Calendar, Heart, Shield, ChevronRight, Loader2 } from 'lucide-react';
import { assets } from '../assets/assets';
import Toast from '../components/Toast';
import HealthRecordModal from '../components/HealthRecordModal';

const ManagePatients = () => {
    const [patients, setPatients] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [toast, setToast] = useState(null);
    const [syncing, setSyncing] = useState(false);
    
    // Filters & Sorting
    const [showFilters, setShowFilters] = useState(false);
    const [sortBy, setSortBy] = useState('newest');

    // Modal states
    const [selectedPatientId, setSelectedPatientId] = useState(null);
    const [isRecordModalOpen, setIsRecordModalOpen] = useState(false);

    const loadPatients = async (showToast = false) => {
        if (showToast) setSyncing(true);
        try {
            const { data } = await fetchPatients();
            setPatients(data);
            if (showToast) setToast({ message: 'Patient registry synchronized', type: 'success' });
        } catch (err) {
            setToast({ message: 'Failed to synchronize patient records', type: 'error' });
        } finally {
            if (showToast) setSyncing(false);
        }
    };

    useEffect(() => {
        loadPatients();
    }, []);

    const openHealthRecord = (id) => {
        setSelectedPatientId(id);
        setIsRecordModalOpen(true);
    };

    const showNotImplemented = () => {
        setToast({ message: 'Feature coming soon', type: 'info' });
    };

    const filteredPatients = patients
        .filter(p => 
            p?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p?.email?.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .sort((a, b) => {
            if (sortBy === 'name-asc') return (a.name || '').localeCompare(b.name || '');
            if (sortBy === 'name-desc') return (b.name || '').localeCompare(a.name || '');
            
            const dateA = new Date(a.createdAt || 0).getTime();
            const dateB = new Date(b.createdAt || 0).getTime();
            
            if (sortBy === 'oldest') return dateA - dateB;
            return dateB - dateA; // newest by default
        });

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            {/* Health Record Modal */}
            <HealthRecordModal 
                isOpen={isRecordModalOpen} 
                onClose={() => setIsRecordModalOpen(false)} 
                patientId={selectedPatientId} 
            />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-[#0f3b5f] rounded-2xl flex items-center justify-center p-4 shadow-xl shadow-blue-900/10">
                        <img src={assets.patients_icon} className="w-full h-full object-contain brightness-0 invert" alt="Patients" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase italic">Patient Archive</h2>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[3px] mt-2">Comprehensive health registry and patient profiles</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => loadPatients(true)}
                        disabled={syncing}
                        className={`p-4 bg-white rounded-2xl border border-gray-100 shadow-sm flex items-center gap-3 transition-all active:scale-95 ${syncing ? 'opacity-50 cursor-not-allowed' : 'hover:border-[#0f3b5f]/30 hover:shadow-md cursor-pointer'}`}
                    >
                        {syncing ? (
                            <Loader2 className="text-[#0f3b5f] animate-spin" size={20} />
                        ) : (
                            <img src={assets.tick_icon} className="w-5 h-5" alt="Sync" />
                        )}
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-700">
                            {syncing ? 'Syncing...' : 'Real-time Sync Active'}
                        </span>
                    </button>
                </div>
            </div>

            {/* Search & Filter Bar */}
            <div className="bg-white p-6 rounded-[35px] shadow-sm border border-gray-100 flex flex-wrap gap-8 items-center justify-between">
                <div className="relative flex-1 max-w-xl">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                    <input 
                        type="text" 
                        placeholder="Search by biometric name, mail or hash ID..." 
                        className="w-full pl-14 pr-6 py-4 bg-gray-50 border border-transparent rounded-2xl text-[11px] font-bold uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-[#0f3b5f]/5 focus:border-[#0f3b5f]/10 transition-all placeholder:text-gray-300"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="relative">
                    <button 
                        onClick={() => setShowFilters(!showFilters)}
                        className={`flex items-center gap-3 px-8 py-4 border rounded-2xl text-[10px] font-black uppercase tracking-[3px] transition-all shadow-sm ${showFilters ? 'bg-[#0f3b5f] text-white border-[#0f3b5f]' : 'text-[#0f3b5f] bg-blue-50/50 border-blue-100 hover:bg-[#0f3b5f] hover:text-white'}`}
                    >
                        <Filter size={16} /> Advanced Filters
                    </button>
                    {showFilters && (
                        <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-3xl shadow-[0_20px_60px_rgba(15,59,95,0.15)] border border-gray-100 py-4 z-50 animate-in fade-in zoom-in-95 duration-200">
                            <div className="px-6 pb-3 mb-2 border-b border-gray-50 flex justify-between items-center">
                                <p className="text-[9px] font-black uppercase tracking-widest text-gray-400">Sort Patients By</p>
                            </div>
                            <div className="flex flex-col">
                                <button onClick={() => setSortBy('newest')} className={`text-left px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${sortBy === 'newest' ? 'text-[#0f3b5f] bg-blue-50' : 'text-gray-500 hover:bg-gray-50 hover:text-[#0f3b5f]'}`}>Newest Added</button>
                                <button onClick={() => setSortBy('oldest')} className={`text-left px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${sortBy === 'oldest' ? 'text-[#0f3b5f] bg-blue-50' : 'text-gray-500 hover:bg-gray-50 hover:text-[#0f3b5f]'}`}>Oldest First</button>
                                <button onClick={() => setSortBy('name-asc')} className={`text-left px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${sortBy === 'name-asc' ? 'text-[#0f3b5f] bg-blue-50' : 'text-gray-500 hover:bg-gray-50 hover:text-[#0f3b5f]'}`}>Name (A-Z)</button>
                                <button onClick={() => setSortBy('name-desc')} className={`text-left px-6 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${sortBy === 'name-desc' ? 'text-[#0f3b5f] bg-blue-50' : 'text-gray-500 hover:bg-gray-50 hover:text-[#0f3b5f]'}`}>Name (Z-A)</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Patients Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {filteredPatients.length > 0 ? (
                    filteredPatients.map((p, i) => (
                        <div key={i} className="bg-white p-10 rounded-[45px] shadow-sm border border-gray-100 hover:shadow-[0_30px_60px_rgba(15,59,95,0.08)] hover:-translate-y-2 transition-all group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-[60px] -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            
                            <div className="flex items-center gap-6 mb-12 relative z-10">
                                <div className="h-20 w-20 bg-gradient-to-br from-blue-50 to-white text-[#0f3b5f] rounded-[28px] flex items-center justify-center font-black text-3xl border border-blue-100 shadow-xl group-hover:bg-[#0f3b5f] group-hover:text-white group-hover:border-[#0f3b5f] transition-all overflow-hidden relative">
                                    {p?.name?.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-black text-gray-800 text-xl tracking-tight leading-none italic group-hover:text-[#0f3b5f] transition-colors">{p?.name}</h4>
                                    <div className="flex items-center mt-3 gap-2">
                                        <Shield size={10} className="text-green-400" />
                                        <p className="text-[9px] font-black text-gray-300 uppercase tracking-[2px]">ID: {p?._id?.slice(-8).toUpperCase()}</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="space-y-6 mb-12 relative z-10">
                                <div className="flex items-center text-[11px] text-gray-400 font-bold uppercase tracking-widest italic">
                                    <div className="w-10 h-10 rounded-[15px] bg-gray-50 flex items-center justify-center mr-5 group-hover:bg-blue-50 transition-all border border-gray-100 group-hover:border-blue-100 shadow-sm">
                                        <Mail className="text-gray-300 group-hover:text-[#0f3b5f]" size={14} />
                                    </div>
                                    {p?.email}
                                </div>
                                <div className="flex items-center text-[11px] text-gray-400 font-bold uppercase tracking-widest italic">
                                    <div className="w-10 h-10 rounded-[15px] bg-gray-50 flex items-center justify-center mr-5 group-hover:bg-blue-50 transition-all border border-gray-100 group-hover:border-blue-100 shadow-sm">
                                        <Phone className="text-gray-300 group-hover:text-[#0f3b5f]" size={14} />
                                    </div>
                                    +1 (555) 000-0000
                                </div>
                                <div className="flex items-center text-[11px] text-gray-400 font-bold uppercase tracking-widest italic">
                                    <div className="w-10 h-10 rounded-[15px] bg-gray-50 flex items-center justify-center mr-5 group-hover:bg-blue-50 transition-all border border-gray-100 group-hover:border-blue-100 shadow-sm">
                                        <Calendar className="text-gray-300 group-hover:text-[#0f3b5f]" size={14} />
                                    </div>
                                    Member since 2024
                                </div>
                            </div>

                            <div className="pt-10 border-t border-gray-50 flex gap-4 relative z-10">
                                <button 
                                    onClick={() => openHealthRecord(p._id)}
                                    className="flex-1 py-5 bg-[#0f3b5f] text-white text-[10px] font-black uppercase tracking-[3px] rounded-[22px] hover:bg-[#1a5a8a] transition-all shadow-xl shadow-blue-100 flex items-center justify-center gap-2 group/btn"
                                >
                                    Health Record <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button 
                                    onClick={showNotImplemented}
                                    className="w-14 h-14 flex items-center justify-center bg-gray-50 text-gray-300 text-[9px] font-black uppercase tracking-[2px] rounded-[22px] hover:bg-white hover:text-[#d32f2f] hover:border-red-100 border border-transparent transition-all shadow-sm"
                                >
                                    <Heart size={20} />
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full py-32 text-center">
                        <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-10 border border-dashed border-gray-200 opacity-30 select-none p-8">
                            <img src={assets.patients_icon} className="w-full h-full object-contain grayscale" alt="No patients" />
                        </div>
                        <p className="text-gray-300 font-black uppercase tracking-[5px] text-[11px] italic">No patients found within the archive</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManagePatients;
