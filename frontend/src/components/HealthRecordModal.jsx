import React, { useState, useEffect } from 'react';
import { X, Calendar, CreditCard, Clipboard, FileText, Activity, Clock, ShieldCheck, User, TrendingUp, AlertCircle } from 'lucide-react';
import { fetchPatientRecord } from '../services/api';

const HealthRecordModal = ({ isOpen, onClose, patientId }) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [record, setRecord] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isOpen && patientId) {
            const loadRecord = async () => {
                setLoading(true);
                try {
                    const { data } = await fetchPatientRecord(patientId);
                    setRecord(data);
                    setError(null);
                } catch (err) {
                    setError('Failed to retrieve clinical history protocols.');
                } finally {
                    setLoading(false);
                }
            };
            loadRecord();
        }
    }, [isOpen, patientId]);

    if (!isOpen) return null;

    const tabs = [
        { id: 'overview', label: 'Overview', icon: <Activity size={14} /> },
        { id: 'history', label: 'Clinical History', icon: <Clipboard size={14} /> },
        { id: 'billing', label: 'Financial Ledger', icon: <CreditCard size={14} /> },
        { id: 'docs', label: 'Documents', icon: <FileText size={14} /> },
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#0f3b5f]/40 backdrop-blur-md animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-6xl h-[85vh] rounded-[50px] shadow-[0_40px_100px_rgba(15,59,95,0.3)] overflow-hidden flex flex-col relative animate-in zoom-in-95 duration-500">
                
                {/* Header */}
                <div className="p-10 border-b border-gray-50 flex justify-between items-center bg-gradient-to-r from-gray-50/50 to-white">
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-[#0f3b5f] rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-blue-900/20 italic">
                            {record?.patient?.name?.charAt(0) || '?'}
                        </div>
                        <div>
                            <div className="flex items-center gap-3">
                                <h2 className="text-2xl font-black text-[#0f3b5f] tracking-tight uppercase italic underline decoration-[4px] decoration-blue-100 underline-offset-8">
                                    {record?.patient?.name || 'Loading Profile...'}
                                </h2>
                                <span className="px-3 py-1 bg-blue-50 text-[#0f3b5f] text-[9px] font-black rounded-full uppercase tracking-widest border border-blue-100">
                                    SECURE_HASH: {patientId?.slice(-8).toUpperCase()}
                                </span>
                            </div>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[3px] mt-4 flex items-center gap-2">
                                <ShieldCheck size={12} className="text-green-500" /> Encrypted Health Registry Access Path
                            </p>
                        </div>
                    </div>
                    <button 
                        onClick={onClose}
                        className="p-4 hover:bg-gray-100 rounded-2xl text-gray-400 transition-all active:scale-95"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Tabs */}
                <div className="px-10 py-4 bg-white border-b border-gray-50 flex gap-2">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-3 px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-[3px] transition-all ${
                                activeTab === tab.id 
                                ? 'bg-[#0f3b5f] text-white shadow-xl shadow-blue-900/20' 
                                : 'text-gray-400 hover:bg-gray-50'
                            }`}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-10 bg-gray-50/30 custom-scrollbar">
                    {loading ? (
                        <div className="h-full flex flex-col items-center justify-center opacity-20 animate-pulse">
                            <Activity size={64} className="text-[#0f3b5f] mb-6" />
                            <p className="text-[11px] font-black uppercase tracking-[5px]">Synchronizing Local Ledger...</p>
                        </div>
                    ) : error ? (
                        <div className="h-full flex flex-col items-center justify-center text-rose-500">
                            <AlertCircle size={48} className="mb-4" />
                            <p className="text-[11px] font-black uppercase tracking-[3px]">{error}</p>
                        </div>
                    ) : (
                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                            {activeTab === 'overview' && (
                                <div className="space-y-10">
                                    {/* Stats Grid */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
                                            <div className="flex justify-between items-start mb-6">
                                                <div className="p-3 bg-blue-50 rounded-xl text-[#0f3b5f]">
                                                    <Calendar size={20} />
                                                </div>
                                                <TrendingUp size={16} className="text-green-500" />
                                            </div>
                                            <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-1">Total Visits</p>
                                            <p className="text-3xl font-black text-gray-900 italic">{record.appointments?.length || 0}</p>
                                        </div>
                                        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
                                            <div className="flex justify-between items-start mb-6">
                                                <div className="p-3 bg-purple-50 rounded-xl text-purple-600">
                                                    <CreditCard size={20} />
                                                </div>
                                                <TrendingUp size={16} className="text-green-500" />
                                            </div>
                                            <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-1">Total Billed</p>
                                            <p className="text-3xl font-black text-gray-900 italic">₹{record.bills?.reduce((acc, b) => acc + (b.amount || 0), 0).toLocaleString('en-IN')}</p>
                                        </div>
                                        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm">
                                            <div className="flex justify-between items-start mb-6">
                                                <div className="p-3 bg-green-50 rounded-xl text-green-600">
                                                    <ShieldCheck size={20} />
                                                </div>
                                                <span className="text-[8px] font-black text-green-500 bg-green-50 px-2 py-1 rounded-full uppercase">Verified</span>
                                            </div>
                                            <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-1">Member Since</p>
                                            <p className="text-3xl font-black text-gray-900 italic">{new Date(record.patient.createdAt).getFullYear()}</p>
                                        </div>
                                    </div>

                                    {/* Detailed Contact */}
                                    <div className="bg-white p-10 rounded-[45px] border border-gray-100 shadow-sm">
                                        <h4 className="text-[10px] font-black uppercase tracking-[4px] text-gray-300 mb-8 pb-4 border-b border-gray-50 flex items-center gap-3">
                                            <User size={14} /> Biometric & Access Profile
                                        </h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                            <div>
                                                <p className="text-[9px] font-black text-gray-300 uppercase tracking-[2px] mb-2">Registered Email</p>
                                                <p className="text-sm font-bold text-[#0f3b5f]">{record.patient.email}</p>
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-black text-gray-300 uppercase tracking-[2px] mb-2">Contact Protocol</p>
                                                <p className="text-sm font-bold text-[#0f3b5f]">{record.patient.phoneNumber || 'N/A'}</p>
                                            </div>
                                            <div className="md:col-span-2">
                                                <p className="text-[9px] font-black text-gray-300 uppercase tracking-[2px] mb-2">Physical Registry Address</p>
                                                <p className="text-sm font-bold text-[#0f3b5f]">{record.patient.address || 'No residential record found in vault.'}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'history' && (
                                <div className="space-y-6">
                                    {record.appointments.length > 0 ? (
                                        record.appointments.map((apt, idx) => (
                                            <div key={idx} className="bg-white p-8 rounded-[35px] border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-8 group hover:-translate-y-1 transition-all">
                                                <div className="flex items-center gap-6">
                                                    <div className="w-14 h-14 rounded-2xl bg-gray-50 flex flex-col items-center justify-center border border-gray-100 group-hover:bg-[#0f3b5f] group-hover:text-white transition-all">
                                                        <span className="text-[8px] font-black uppercase opacity-40">{new Date(apt.appointmentDate).toLocaleString('default', { month: 'short' })}</span>
                                                        <span className="text-xl font-black italic">{new Date(apt.appointmentDate).getDate()}</span>
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-3 mb-1">
                                                            <h5 className="font-black text-gray-800 tracking-tight italic">Dr. {apt.doctor?.user?.name || 'TBA'}</h5>
                                                            <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                                                apt.status === 'approved' ? 'bg-green-50 text-green-500' : 'bg-rose-50 text-rose-500'
                                                            }`}>
                                                                {apt.status}
                                                            </span>
                                                        </div>
                                                        <p className="text-[10px] text-gray-400 font-bold italic leading-relaxed">
                                                            {apt.reason || 'Routine systematic clinical check-up.'}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-10">
                                                    <div className="text-right">
                                                        <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest mb-1">Timeline</p>
                                                        <p className="text-[10px] font-black text-[#0f3b5f] flex items-center gap-2 justify-end uppercase">
                                                            <Clock size={12} /> {new Date(apt.appointmentDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="p-20 text-center opacity-20">
                                            <Clipboard size={48} className="mx-auto mb-4" />
                                            <p className="text-[10px] font-black uppercase tracking-[4px]">Clinical Registry Empty</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'billing' && (
                                <div className="space-y-6">
                                    {record.bills.length > 0 ? (
                                        <div className="bg-white rounded-[35px] border border-gray-100 shadow-sm overflow-hidden">
                                            <table className="w-full text-left">
                                                <thead className="bg-gray-50/50 border-b border-gray-50">
                                                    <tr>
                                                        <th className="px-10 py-6 text-[9px] font-black uppercase text-gray-300 tracking-[3px]">Ledger ID</th>
                                                        <th className="px-10 py-6 text-[9px] font-black uppercase text-gray-300 tracking-[3px]">Date</th>
                                                        <th className="px-10 py-6 text-[9px] font-black uppercase text-gray-300 tracking-[3px]">Status</th>
                                                        <th className="px-10 py-6 text-[9px] font-black uppercase text-gray-300 tracking-[3px] text-right">Value (INR)</th>
                                                    </tr>
                                                </thead>
                                                <tbody className="divide-y divide-gray-50">
                                                    {record.bills.map((bill, idx) => (
                                                        <tr key={idx} className="hover:bg-gray-50/20 transition-all font-bold">
                                                            <td className="px-10 py-6 text-[10px] font-mono text-gray-400">REF-{bill._id.slice(-6).toUpperCase()}</td>
                                                            <td className="px-10 py-6 text-[10px] text-[#0f3b5f]">{new Date(bill.createdAt).toLocaleDateString()}</td>
                                                            <td className="px-10 py-6">
                                                                <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest italic ${
                                                                    bill.status === 'paid' ? 'bg-green-50 text-green-500' : 'bg-rose-50 text-rose-500'
                                                                }`}>
                                                                    {bill.status}
                                                                </span>
                                                            </td>
                                                            <td className="px-10 py-6 text-right text-sm font-black text-gray-900 italic">₹{bill.amount.toLocaleString('en-IN')}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <div className="p-20 text-center opacity-20">
                                            <CreditCard size={48} className="mx-auto mb-4" />
                                            <p className="text-[10px] font-black uppercase tracking-[4px]">No Financial Records Found</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'docs' && (
                                <div className="p-20 text-center opacity-20 flex flex-col items-center">
                                    <ShieldCheck size={64} className="mb-6" />
                                    <p className="text-[11px] font-black uppercase tracking-[5px] mb-4">Encrypted Vault Access</p>
                                    <p className="text-[9px] font-bold uppercase tracking-[2px] max-w-xs mx-auto">Documents are stored in a secured regional data center and will be decoded upon request.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                <div className="p-8 border-t border-gray-50 flex justify-end gap-4 bg-gray-50/30">
                    <button 
                        onClick={onClose}
                        className="px-10 py-5 bg-white border border-gray-100 rounded-2xl text-[10px] font-black uppercase tracking-[3px] text-gray-400 hover:text-[#0f3b5f] hover:border-blue-100 transition-all shadow-sm"
                    >
                        Close Registry
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HealthRecordModal;
