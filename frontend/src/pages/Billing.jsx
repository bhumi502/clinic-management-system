import React, { useState, useEffect } from 'react';
import { jsPDF } from 'jspdf';
import { fetchBills, createBill, updateBill, fetchPatients } from '../services/api';
import { Receipt, Download, Plus, Filter, Activity, TrendingUp, CreditCard, Pencil, X, Loader2, CheckCircle } from 'lucide-react';
import Toast from '../components/Toast';

const Billing = () => {
    const [bills, setBills] = useState([]);
    const [patients, setPatients] = useState([]);
    const [filter, setFilter] = useState('all');
    const [userInfo] = useState(JSON.parse(localStorage.getItem('userInfo')));
    const [toast, setToast] = useState(null);
    const [loading, setLoading] = useState(true);

    // Add new bill modal
    const [showAddModal, setShowAddModal] = useState(false);
    const [addForm, setAddForm] = useState({ patientId: '', amount: '', status: 'unpaid' });
    const [adding, setAdding] = useState(false);

    // Edit bill modal
    const [editBill, setEditBill] = useState(null);
    const [editForm, setEditForm] = useState({ amount: '', status: 'paid' });
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const load = async () => {
            try {
                const { data } = await fetchBills();
                setBills(data);
            } catch (err) {
                setToast({ message: 'Financial records synchronization failed', type: 'error' });
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    // Load patients when add modal opens
    useEffect(() => {
        if (showAddModal && patients.length === 0) {
            fetchPatients()
                .then(({ data }) => setPatients(data))
                .catch(() => setToast({ message: 'Could not load patients list', type: 'error' }));
        }
    }, [showAddModal]);

    const filteredBills = bills.filter(bill => {
        if (filter === 'paid') return bill.status === 'paid';
        if (filter === 'pending') return bill.status === 'unpaid' || bill.status === 'pending';
        return true;
    });

    // Add new bill
    const handleAddSubmit = async (e) => {
        e.preventDefault();
        setAdding(true);
        try {
            const { data } = await createBill({
                patientId: addForm.patientId,
                amount: Number(addForm.amount),
                status: addForm.status,
            });
            setBills(prev => [data, ...prev]);
            setAddForm({ patientId: '', amount: '', status: 'unpaid' });
            setShowAddModal(false);
            setToast({ message: 'Bill created successfully', type: 'success' });
        } catch (err) {
            setToast({ message: err?.response?.data?.message || 'Failed to create bill', type: 'error' });
        } finally {
            setAdding(false);
        }
    };

    // Edit bill
    const openEdit = (bill) => {
        setEditBill(bill);
        setEditForm({ amount: bill.amount, status: bill.status });
    };

    const handleEditSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const { data } = await updateBill(editBill._id, editForm);
            setBills(prev => prev.map(b => b._id === data._id ? { ...b, ...data } : b));
            setEditBill(null);
            setToast({ message: 'Bill updated successfully', type: 'success' });
        } catch (err) {
            setToast({ message: 'Failed to update bill', type: 'error' });
        } finally {
            setSaving(false);
        }
    };

    const handleDownload = (bill) => {
        const doc = new jsPDF({ unit: 'pt', format: 'a4' });
        const padding = 40;
        const lineHeight = 22;
        let y = padding;

        doc.setFontSize(18);
        doc.setFont(undefined, 'bold');
        doc.text('Clinic Invoice', padding, y);

        y += lineHeight * 1.5;
        doc.setFontSize(11);
        doc.setFont(undefined, 'normal');

        const formatLine = (label, value) => `${label}: ${value}`;
        const dateStr = new Date(bill.billingDate || bill.createdAt).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });

        const lines = [
            formatLine('Invoice', `REF-${bill._id.slice(-8).toUpperCase()}`),
            formatLine('Date', dateStr),
            formatLine('Patient', bill.patient?.name || 'Unknown'),
            formatLine('Patient ID', bill.patient?._id?.slice(-6).toUpperCase() || 'N/A'),
            formatLine('Amount (INR)', `₹${(bill.amount || 0).toLocaleString('en-IN')}`),
            formatLine('Status', bill.status),
            '',
            'Thank you for choosing our clinic.',
        ];

        lines.forEach((line) => {
            doc.text(line, padding, y);
            y += lineHeight;
        });

        doc.save(`bill-${bill._id}.pdf`);
    };

    const isAdminOrSuper = ['admin', 'super_admin'].includes(userInfo?.role);

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase italic underline decoration-[6px] decoration-[#0f3b5f]/20 underline-offset-[12px]">Financial Center</h2>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[3px] mt-6">Secure audit trails and enterprise billing</p>
                </div>
                {isAdminOrSuper && (
                    <button
                        onClick={() => setShowAddModal(true)}
                        className="flex items-center gap-3 px-10 py-5 bg-[#0f3b5f] text-white rounded-[25px] hover:bg-[#d32f2f] transition-all shadow-2xl shadow-blue-200 active:scale-95 text-[11px] font-black uppercase tracking-[4px]"
                    >
                        <Plus size={20} /> New Consultation Invoice
                    </button>
                )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                <div className="bg-white p-10 rounded-[50px] border border-gray-100 shadow-sm group hover:border-[#0f3b5f]/30 transition-all hover:shadow-[0_40px_80px_rgba(15,59,95,0.06)] relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50/50 rounded-full -mr-20 -mt-20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex justify-between items-start mb-10 relative z-10">
                        <div className="p-4 bg-gray-50 rounded-[20px] group-hover:bg-blue-50 transition-colors">
                            <CreditCard className="text-gray-400 group-hover:text-[#0f3b5f]" size={24} />
                        </div>
                        <TrendingUp size={20} className="text-green-400 opacity-30" />
                    </div>
                    <p className="text-[10px] uppercase font-black text-gray-300 mb-2 tracking-[4px] relative z-10">Receivables</p>
                    <p className="text-4xl font-black text-gray-900 tracking-tight relative z-10 italic">
                        ₹{bills.filter(b => b.status !== 'paid').reduce((s, b) => s + (b.amount || 0), 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </p>
                </div>

                <div className="bg-gradient-to-br from-[#0f3b5f] to-[#1a5a8a] p-10 rounded-[50px] border border-white shadow-2xl shadow-blue-200 group relative overflow-hidden transform hover:-translate-y-2 transition-all">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-white/20 rounded-full -mr-24 -mt-24 blur-[80px]"></div>
                    <div className="flex justify-between items-start mb-10 relative z-10">
                        <div className="p-4 bg-white/20 backdrop-blur-md rounded-[20px]">
                            <Activity className="text-white" size={24} />
                        </div>
                        <TrendingUp size={20} className="text-white opacity-50" />
                    </div>
                    <p className="text-[10px] uppercase font-black text-white/70 mb-2 tracking-[4px] relative z-10">Total Rev (MTD)</p>
                    <p className="text-4xl font-black text-white tracking-tight relative z-10 italic">
                        ₹{bills.filter(b => b.status === 'paid').reduce((s, b) => s + (b.amount || 0), 0).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </p>
                </div>

                <div className="bg-white p-10 rounded-[50px] border border-gray-100 shadow-sm group hover:border-[#0f3b5f]/30 transition-all hover:shadow-[0_40px_80px_rgba(15,59,95,0.06)] relative overflow-hidden">
                    <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-50/50 rounded-full -mr-20 -mb-20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="flex justify-between items-start mb-10 relative z-10">
                        <div className="p-4 bg-gray-50 rounded-[20px] group-hover:bg-blue-50 transition-colors">
                            <Receipt className="text-gray-400 group-hover:text-[#0f3b5f]" size={24} />
                        </div>
                        <span className="text-[9px] font-black text-green-500 bg-green-50 px-3 py-1 rounded-full">Total</span>
                    </div>
                    <p className="text-[10px] uppercase font-black text-gray-300 mb-2 tracking-[4px] relative z-10">Total Bills</p>
                    <p className="text-4xl font-black text-gray-900 tracking-tight relative z-10 italic">{bills.length}</p>
                </div>
            </div>

            {/* Bills Table */}
            <div className="bg-white rounded-[55px] shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-10 border-b border-gray-50 flex flex-wrap gap-6 justify-between bg-white items-center">
                    <div className="flex bg-gray-50 p-2 rounded-[25px] border border-gray-100 space-x-2">
                        {[['all', 'Full Audit'], ['paid', 'Paid Only'], ['pending', 'Pending']].map(([val, label]) => (
                            <button
                                key={val}
                                onClick={() => setFilter(val)}
                                className={`px-10 py-3 rounded-[18px] text-[10px] font-black uppercase tracking-[3px] transition-all ${
                                    filter === val
                                        ? 'bg-white text-[#0f3b5f] shadow-xl shadow-blue-100 border border-blue-100/50'
                                        : 'text-gray-400 hover:text-[#0f3b5f]'
                                }`}
                            >
                                {label}
                            </button>
                        ))}
                    </div>
                    <button className="text-gray-300 p-5 bg-gray-50 hover:bg-white rounded-[22px] border border-transparent hover:border-blue-100 transition-all hover:text-[#0f3b5f] shadow-sm hover:shadow-xl">
                        <Filter size={24} />
                    </button>
                </div>

                <div className="overflow-x-auto p-4">
                    <table className="w-full text-left">
                        <thead className="bg-white text-[9px] font-black uppercase text-gray-300 tracking-[4px]">
                            <tr>
                                <th className="px-12 py-8">Ledger ID</th>
                                <th className="px-12 py-8">Recipient</th>
                                <th className="px-12 py-8 text-center">Protocol Date</th>
                                <th className="px-12 py-8">Value (INR)</th>
                                <th className="px-12 py-8 text-center">Status</th>
                                <th className="px-12 py-8 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {filteredBills.length > 0 ? (
                                filteredBills.map(bill => (
                                    <tr key={bill._id} className="hover:bg-blue-50/10 transition-all group">
                                        <td className="px-12 py-10">
                                            <span className="font-mono text-[10px] text-gray-300 font-black tracking-[3px] bg-gray-50/50 px-4 py-2 rounded-xl border border-gray-50 group-hover:bg-white transition-all group-hover:text-[#0f3b5f]">
                                                REF-{bill._id.slice(-8).toUpperCase()}
                                            </span>
                                        </td>
                                        <td className="px-12 py-10">
                                            <p className="font-black text-gray-800 text-lg tracking-tight italic">{bill.patient?.name}</p>
                                            <p className="text-[10px] text-gray-300 font-black uppercase tracking-[2px] mt-1">ID: {bill.patient?._id?.slice(-6).toUpperCase()}</p>
                                        </td>
                                        <td className="px-12 py-10 text-center">
                                            <span className="text-xs font-black text-gray-500 bg-gray-50 px-4 py-2 rounded-lg italic">
                                                {new Date(bill.billingDate || bill.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                            </span>
                                        </td>
                                        <td className="px-12 py-10">
                                            <div className="flex items-baseline gap-1">
                                                <span className="text-[10px] font-black text-gray-300">₹</span>
                                                <span className="font-black text-gray-900 text-2xl tracking-tighter italic">{(bill.amount || 0).toLocaleString('en-IN')}</span>
                                            </div>
                                        </td>
                                        <td className="px-12 py-10 text-center">
                                            <span className={`px-8 py-3 rounded-[15px] text-[10px] font-black uppercase tracking-[3px] border italic ${
                                                bill.status === 'paid'
                                                    ? 'bg-green-50 text-green-500 border-green-100'
                                                    : 'bg-rose-50 text-rose-500 border-rose-100'
                                            }`}>
                                                {bill.status}
                                            </span>
                                        </td>
                                        <td className="px-12 py-10">
                                            <div className="flex justify-end gap-3">
                                                {userInfo?.role === 'super_admin' && (
                                                    <button
                                                        onClick={() => openEdit(bill)}
                                                        className="text-[#0f3b5f] hover:bg-white p-4 rounded-[18px] transition-all border border-transparent hover:border-blue-100 shadow-sm hover:shadow-lg group/edit"
                                                        title="Edit Bill"
                                                    >
                                                        <Pencil size={18} className="group-hover/edit:scale-110 transition-transform" />
                                                    </button>
                                                )}
                                                <button
                                                    onClick={() => handleDownload(bill)}
                                                    className="text-[#0f3b5f] hover:bg-white p-4 rounded-[18px] transition-all border border-transparent hover:border-blue-100 shadow-sm hover:shadow-lg group/down"
                                                    title="Download invoice"
                                                >
                                                    <Download size={18} className="group-hover/down:scale-110 transition-transform" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : !loading && (
                                <tr>
                                    <td colSpan="6" className="px-12 py-32 text-center">
                                        <div className="flex flex-col items-center opacity-20 select-none">
                                            <Receipt size={64} className="mb-6" />
                                            <p className="text-[11px] font-black uppercase tracking-[6px]">
                                                {filter === 'paid' ? 'No Paid Bills Found' : filter === 'pending' ? 'No Pending Bills Found' : 'Financial Database Empty'}
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ── Add New Bill Modal ── */}
            {showAddModal && (
                <div className="fixed inset-0 bg-blue-900/10 backdrop-blur-xl flex items-center justify-center p-4 z-[100] animate-in fade-in duration-300">
                    <div className="bg-white rounded-[50px] w-full max-w-md p-10 shadow-[0_0_100px_rgba(15,59,95,0.15)] border border-white animate-in zoom-in-95 duration-300 relative">
                        <button onClick={() => setShowAddModal(false)} className="absolute top-8 right-8 p-3 text-gray-400 hover:text-red-500 transition-all">
                            <X size={20} />
                        </button>

                        <div className="mb-10">
                            <h3 className="text-xl font-black text-[#0f3b5f] uppercase tracking-tight italic">New Consultation Invoice</h3>
                            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[3px] mt-2">Create a billing record for a patient</p>
                        </div>

                        <form onSubmit={handleAddSubmit} className="space-y-6">
                            {/* Patient selector */}
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Select Patient</label>
                                <select
                                    required
                                    value={addForm.patientId}
                                    onChange={(e) => setAddForm({ ...addForm, patientId: e.target.value })}
                                    className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-[12px] font-bold focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner appearance-none"
                                >
                                    <option value="">— Choose a patient —</option>
                                    {patients.map(p => (
                                        <option key={p._id} value={p._id}>{p.name} ({p.email})</option>
                                    ))}
                                </select>
                            </div>

                            {/* Amount */}
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Amount (₹)</label>
                                <input
                                    type="number"
                                    min="0"
                                    required
                                    placeholder="e.g. 2500"
                                    value={addForm.amount}
                                    onChange={(e) => setAddForm({ ...addForm, amount: e.target.value })}
                                    className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-[13px] font-bold focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner"
                                />
                            </div>

                            {/* Status */}
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Payment Status</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {[['paid', 'Paid'], ['unpaid', 'Unpaid']].map(([val, label]) => (
                                        <button
                                            key={val}
                                            type="button"
                                            onClick={() => setAddForm({ ...addForm, status: val })}
                                            className={`py-4 rounded-[18px] text-[10px] font-black uppercase tracking-widest border transition-all flex items-center justify-center gap-2 ${
                                                addForm.status === val
                                                    ? val === 'paid'
                                                        ? 'bg-green-50 text-green-600 border-green-200 shadow-md'
                                                        : 'bg-rose-50 text-rose-500 border-rose-200 shadow-md'
                                                    : 'bg-white text-gray-400 border-gray-100 hover:bg-gray-50'
                                            }`}
                                        >
                                            {val === 'paid' && <CheckCircle size={14} />}
                                            {label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={adding}
                                className="w-full py-5 bg-[#0f3b5f] text-white rounded-[20px] font-black text-[10px] uppercase tracking-[3px] shadow-2xl shadow-blue-900/20 hover:bg-[#d32f2f] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 mt-4"
                            >
                                {adding ? <Loader2 className="animate-spin" size={18} /> : <><Plus size={16} /> Create Invoice</>}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* ── Edit Bill Modal (super_admin) ── */}
            {editBill && (
                <div className="fixed inset-0 bg-blue-900/10 backdrop-blur-xl flex items-center justify-center p-4 z-[100] animate-in fade-in duration-300">
                    <div className="bg-white rounded-[50px] w-full max-w-md p-10 shadow-[0_0_100px_rgba(15,59,95,0.15)] border border-white animate-in zoom-in-95 duration-300 relative">
                        <button onClick={() => setEditBill(null)} className="absolute top-8 right-8 p-3 text-gray-400 hover:text-red-500 transition-all">
                            <X size={20} />
                        </button>

                        <div className="mb-10">
                            <h3 className="text-xl font-black text-[#0f3b5f] uppercase tracking-tight italic">Edit Bill</h3>
                            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[3px] mt-2">
                                REF-{editBill._id.slice(-8).toUpperCase()} &nbsp;·&nbsp; {editBill.patient?.name}
                            </p>
                        </div>

                        <form onSubmit={handleEditSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Amount (₹)</label>
                                <input
                                    type="number" min="0" required
                                    value={editForm.amount}
                                    onChange={(e) => setEditForm({ ...editForm, amount: e.target.value })}
                                    className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-[13px] font-bold focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Payment Status</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['paid', 'pending'].map(s => (
                                        <button
                                            key={s} type="button"
                                            onClick={() => setEditForm({ ...editForm, status: s })}
                                            className={`py-4 rounded-[18px] text-[10px] font-black uppercase tracking-widest border transition-all flex items-center justify-center gap-2 ${
                                                editForm.status === s
                                                    ? s === 'paid' ? 'bg-green-50 text-green-600 border-green-200 shadow-md' : 'bg-rose-50 text-rose-500 border-rose-200 shadow-md'
                                                    : 'bg-white text-gray-400 border-gray-100 hover:bg-gray-50'
                                            }`}
                                        >
                                            {s === 'paid' && <CheckCircle size={14} />}
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <button
                                type="submit" disabled={saving}
                                className="w-full py-5 bg-[#0f3b5f] text-white rounded-[20px] font-black text-[10px] uppercase tracking-[3px] shadow-2xl shadow-blue-900/20 hover:bg-[#d32f2f] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 mt-4"
                            >
                                {saving ? <Loader2 className="animate-spin" size={18} /> : 'Save Changes'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Billing;
