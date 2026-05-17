import React, { useState, useEffect } from 'react';
import { Hospital, MapPin, Phone, Mail, Activity, Plus, Search, Filter, X, Loader2, Trash2, Settings, Info } from 'lucide-react';
import { fetchClinics, createClinic, updateClinic, deleteClinic } from '../services/api';

const ManageClinics = () => {
    const [clinics, setClinics] = useState([]);
    const [pageLoading, setPageLoading] = useState(true);

    const [showModal, setShowModal] = useState(false);
    const [newClinic, setNewClinic] = useState({ name: '', location: '', phone: '', status: 'Active' });
    const [loading, setLoading] = useState(false);

    // Settings & Logs Modals
    const [selectedClinic, setSelectedClinic] = useState(null);
    const [showSettings, setShowSettings] = useState(false);
    const [showLogs, setShowLogs] = useState(false);

    useEffect(() => {
        const loadClinics = async () => {
            try {
                const { data } = await fetchClinics();
                setClinics(data);
            } catch (err) {
                console.error('Failed to load clinics:', err);
            } finally {
                setPageLoading(false);
            }
        };
        loadClinics();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await createClinic(newClinic);
            setClinics([data, ...clinics]);
            setShowModal(false);
            setNewClinic({ name: '', location: '', phone: '', status: 'Active' });
        } catch (err) {
            console.error('Failed to create clinic:', err);
            alert('Something went wrong during registration.');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { data } = await updateClinic(selectedClinic._id, selectedClinic);
            setClinics(clinics.map(c => c._id === data._id ? data : c));
            setShowSettings(false);
        } catch (err) {
            console.error('Update failed:', err);
            alert('Failed to update node configuration.');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('CRITICAL: Revoke clinic registration and all associated credentials?')) {
            try {
                await deleteClinic(id);
                setClinics(clinics.filter(c => c._id !== id));
                setShowSettings(false);
            } catch (err) {
                console.error('Revocation failed:', err);
                alert('System error during node revocation.');
            }
        }
    };

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase italic underline decoration-[6px] decoration-[#0f3b5f]/10 underline-offset-8">Clinic Network</h2>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[3px] mt-2">Manage global clinic nodes and infrastructure</p>
                </div>
                <button 
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-[#0f3b5f] to-[#1a5a8a] text-white rounded-[20px] font-black text-[10px] uppercase tracking-widest hover:shadow-xl hover:shadow-blue-100 transition-all hover:-translate-y-0.5 active:translate-y-0"
                >
                    <Plus size={18} /> Register New Unit
                </button>
            </div>

            {/* Search & Stats Bar */}
            <div className="bg-white p-6 rounded-[35px] shadow-sm border border-gray-100 flex flex-wrap gap-8 items-center justify-between">
                <div className="relative flex-1 max-w-xl">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                    <input 
                        type="text" 
                        placeholder="Search clinic nodes by name or sector..." 
                        className="w-full pl-14 pr-6 py-4 bg-gray-50 border border-transparent rounded-2xl text-[11px] font-bold uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-[#0f3b5f]/5 focus:border-[#0f3b5f]/10 transition-all placeholder:text-gray-300"
                    />
                </div>
                <div className="flex items-center gap-10 px-6 border-l border-gray-50">
                    <div className="text-center">
                        <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-1">Active Nodes</p>
                        <p className="text-xl font-black text-gray-900">{clinics.length}</p>
                    </div>
                </div>
            </div>

            {/* Clinics List */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {pageLoading ? (
                    <div className="col-span-full py-20 flex flex-col items-center opacity-30">
                        <Loader2 className="animate-spin mb-4" size={40} />
                        <p className="text-[10px] font-black uppercase tracking-[4px]">Initializing Node Network...</p>
                    </div>
                ) : clinics.length > 0 ? (
                    clinics.map((clinic) => (
                        <div key={clinic._id || clinic.id} className="bg-white p-10 rounded-[45px] shadow-sm border border-transparent hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-500/5 transition-all group relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-[60px] -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            
                            <div className="flex items-center gap-8 mb-10 relative z-10">
                                <div className="h-20 w-20 bg-gradient-to-br from-blue-50 to-white text-[#0f3b5f] rounded-[28px] flex items-center justify-center border border-blue-100 shadow-xl group-hover:scale-105 transition-transform">
                                    <Hospital size={32} />
                                </div>
                                <div>
                                    <h4 className="font-black text-gray-800 text-2xl tracking-tight leading-tight italic">{clinic.name}</h4>
                                    <span className={`px-4 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-[2px] mt-3 inline-block ${
                                        clinic.status === 'Active' ? 'bg-green-50 text-green-500' : 'bg-yellow-50 text-yellow-600'
                                    }`}>
                                        Status: {clinic.status}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-6 mb-10 relative z-10">
                                <div className="flex items-center text-[11px] text-gray-400 font-bold uppercase tracking-widest italic">
                                    <MapPin className="text-[#d32f2f] mr-4" size={16} /> {clinic.location}
                                </div>
                                <div className="flex items-center text-[11px] text-gray-400 font-bold uppercase tracking-widest italic">
                                    <Phone className="text-[#d32f2f] mr-4" size={16} /> {clinic.phone}
                                </div>
                            </div>

                            <div className="pt-8 border-t border-gray-50 flex gap-4 relative z-10">
                                <button 
                                    onClick={() => { setSelectedClinic({...clinic}); setShowSettings(true); }}
                                    className="w-full py-4 bg-white text-[#0f3b5f] border border-blue-100 text-[10px] font-black uppercase tracking-[3px] rounded-2xl hover:bg-[#0f3b5f] hover:text-white transition-all shadow-sm flex items-center justify-center gap-2"
                                >
                                    <Settings size={14} /> Node Settings
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="col-span-full py-32 text-center opacity-10">
                        <Hospital size={64} className="mx-auto mb-6" />
                        <p className="text-sm font-black uppercase tracking-[8px]">Static Network Offline</p>
                    </div>
                )}
            </div>

            {/* Registration Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-blue-900/10 backdrop-blur-xl flex items-start justify-center p-4 z-[100] animate-in fade-in duration-500 overflow-y-auto">
                    <div className="bg-white rounded-[50px] w-full max-w-2xl p-10 md:p-16 shadow-[0_0_100px_rgba(15,59,95,0.15)] border border-white animate-in zoom-in-95 duration-500 relative overflow-hidden my-8">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-[100px] -mr-32 -mt-32 opacity-50"></div>
                        
                        <div className="flex justify-between items-center mb-12 relative z-10">
                            <div>
                                <h3 className="text-2xl font-black text-[#0f3b5f] uppercase tracking-tight italic">Register Unit</h3>
                                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[3px] mt-2">Add New Clinic Node to Network</p>
                            </div>
                            <button onClick={() => setShowModal(false)} className="p-4 bg-gray-50 text-gray-400 rounded-2xl hover:bg-red-50 hover:text-red-500 transition-all border border-gray-100 hover:border-red-100">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Clinic Name</label>
                                <input 
                                    type="text" 
                                    required
                                    placeholder="E.G. METRO HEALTH CENTER" 
                                    className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[25px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner"
                                    value={newClinic.name}
                                    onChange={(e) => setNewClinic({...newClinic, name: e.target.value.toUpperCase()})}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Infrastructure Location</label>
                                    <input 
                                        type="text" 
                                        required
                                        placeholder="SECTOR / BLOCK / CITY" 
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[25px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner"
                                        value={newClinic.location}
                                        onChange={(e) => setNewClinic({...newClinic, location: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Contact Protocol</label>
                                    <input 
                                        type="text" 
                                        required
                                        placeholder="+91 XXXX-XXXXXX" 
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[25px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner"
                                        value={newClinic.phone}
                                        onChange={(e) => setNewClinic({...newClinic, phone: e.target.value})}
                                    />
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                disabled={loading}
                                className="w-full py-6 bg-[#0f3b5f] text-white rounded-[25px] font-black text-[11px] uppercase tracking-[4px] shadow-2xl shadow-blue-900/20 hover:bg-[#d32f2f] hover:-translate-y-1 active:translate-y-0 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="animate-spin" size={20} /> : (
                                    <>
                                        Commit Node Registration
                                        <Plus size={18} />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            )}
            {/* Node Settings Modal */}
            {showSettings && selectedClinic && (
                <div className="fixed inset-0 bg-blue-900/10 backdrop-blur-xl flex items-center justify-center p-4 z-[100] animate-in fade-in duration-500">
                    <div className="bg-white rounded-[50px] w-full max-w-xl p-10 md:p-14 shadow-[0_0_100px_rgba(15,59,95,0.15)] border border-white animate-in zoom-in-95 duration-500 relative overflow-hidden">
                        <div className="flex justify-between items-center mb-10 relative z-10">
                            <div>
                                <h3 className="text-2xl font-black text-[#0f3b5f] uppercase tracking-tight italic">Node Configuration</h3>
                                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[3px] mt-2">Adjust Clinical Infrastructure Parameters</p>
                            </div>
                            <button onClick={() => setShowSettings(false)} className="p-4 bg-gray-50 text-gray-400 rounded-2xl hover:bg-red-50 hover:text-red-500 transition-all">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleUpdate} className="space-y-6 relative z-10">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Network Identity</label>
                                <input 
                                    type="text" 
                                    required
                                    className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[25px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner"
                                    value={selectedClinic.name}
                                    onChange={(e) => setSelectedClinic({...selectedClinic, name: e.target.value.toUpperCase()})}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Location</label>
                                    <input 
                                        type="text" required
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[25px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner"
                                        value={selectedClinic.location}
                                        onChange={(e) => setSelectedClinic({...selectedClinic, location: e.target.value})}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Protocol Status</label>
                                    <select 
                                        className="w-full px-8 py-5 bg-gray-50 border border-transparent rounded-[25px] text-xs font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner"
                                        value={selectedClinic.status}
                                        onChange={(e) => setSelectedClinic({...selectedClinic, status: e.target.value})}
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                        <option value="Maintenance">Maintenance</option>
                                    </select>
                                </div>
                            </div>
                            
                            <div className="flex gap-4 pt-4">
                                <button 
                                    type="button"
                                    onClick={() => handleDelete(selectedClinic._id)}
                                    className="p-5 bg-red-50 text-red-500 rounded-[25px] hover:bg-red-500 hover:text-white transition-all"
                                >
                                    <Trash2 size={24} />
                                </button>
                                <button 
                                    type="submit" 
                                    disabled={loading}
                                    className="flex-1 py-5 bg-[#0f3b5f] text-white rounded-[25px] font-black text-[11px] uppercase tracking-[4px] shadow-2xl shadow-blue-900/10 hover:bg-[#1a5a8a] transition-all flex items-center justify-center gap-3"
                                >
                                    {loading ? <Loader2 className="animate-spin" size={20} /> : 'Synchronize Config'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageClinics;
