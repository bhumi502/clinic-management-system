import React, { useState, useEffect } from 'react';
import { fetchAdmins, deleteUser } from '../services/api';
import { Trash2, Search, UserCheck, Shield, ChevronRight, Activity } from 'lucide-react';
import Toast from '../components/Toast';

const ManageAdmins = () => {
    const [admins, setAdmins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [toast, setToast] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        loadAdmins();
    }, []);

    const loadAdmins = async () => {
        try {
            const { data } = await fetchAdmins();
            setAdmins(data);
        } catch (error) {
            setToast({ message: 'Failed to synchronize administrators', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('CRITICAL: Are you sure you want to revoke administrative access for this user?')) {
            try {
                await deleteUser(id);
                setToast({ message: 'Administrative access revoked', type: 'success' });
                loadAdmins();
            } catch (error) {
                setToast({ message: 'System error during revocation', type: 'error' });
            }
        }
    };

    const filteredAdmins = admins.filter(admin => 
        admin.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        admin.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Security Council</h2>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[3px] mt-2">Manage system administrators and access levels</p>
                </div>
            </div>

            {/* Search Cluster */}
            <div className="bg-white p-6 rounded-[35px] shadow-sm border border-gray-100 flex flex-wrap gap-8 items-center justify-between">
                <div className="relative flex-1 max-w-xl">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                    <input 
                        type="text" 
                        placeholder="Filter by name or secure email..." 
                        className="w-full pl-14 pr-6 py-4 bg-gray-50 border border-transparent rounded-2xl text-[11px] font-bold uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-[#0f3b5f]/5 focus:border-[#0f3b5f]/10 transition-all placeholder:text-gray-300"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex items-center gap-10 px-6">
                    <div className="text-center">
                        <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-1">Active Admins</p>
                        <p className="text-xl font-black text-gray-900">{admins.length}</p>
                    </div>
                </div>
            </div>

            {/* Admins Table */}
            <div className="bg-white rounded-[45px] shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto p-4">
                    <table className="w-full text-left">
                        <thead className="bg-white text-[9px] uppercase text-gray-300 font-black tracking-[3px]">
                            <tr>
                                <th className="px-10 py-6">Identity Reference</th>
                                <th className="px-10 py-6">Communication</th>
                                <th className="px-10 py-6 text-center">Status</th>
                                <th className="px-10 py-6 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredAdmins.length > 0 ? (
                                filteredAdmins.map(admin => (
                                    <tr key={admin._id} className="hover:bg-blue-50/20 transition-all group">
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-6">
                                                <div className="w-16 h-16 bg-gradient-to-br from-blue-50 to-white text-[#0f3b5f] rounded-[22px] flex items-center justify-center font-black text-xl border border-blue-100 shadow-xl shadow-gray-100 group-hover:scale-105 transition-transform overflow-hidden relative">
                                                    {admin.name?.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-black text-gray-800 text-lg tracking-tight italic">{admin.name}</p>
                                                    <p className="text-[10px] text-gray-300 font-black uppercase tracking-widest mt-1">Verified Admin Member</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-3">
                                                <Activity size={14} className="text-[#d32f2f]" />
                                                <span className="text-[11px] font-bold text-gray-500 italic">
                                                    {admin.email}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8 text-center">
                                            <span className="px-6 py-2.5 bg-green-50 text-green-500 text-[9px] rounded-xl font-black inline-flex items-center uppercase tracking-[2px] border border-green-100 shadow-sm shadow-green-100/30">
                                                <UserCheck size={12} className="mr-2" /> Active Slot
                                            </span>
                                        </td>
                                        <td className="px-10 py-8 text-center">
                                            <div className="flex items-center justify-center">
                                                <button 
                                                    onClick={() => handleDelete(admin._id)}
                                                    className="p-4 text-gray-200 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all border border-transparent hover:border-red-100 hover:shadow-lg shadow-red-100"
                                                    title="Revoke Access"
                                                ><Trash2 size={20} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : !loading && (
                                <tr>
                                    <td colSpan="4" className="px-10 py-24 text-center">
                                        <div className="flex flex-col items-center opacity-20 outline-none select-none">
                                            <Shield size={48} className="mb-4" />
                                            <p className="text-[10px] font-black uppercase tracking-[4px]">No Administrative Records</p>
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

export default ManageAdmins;
