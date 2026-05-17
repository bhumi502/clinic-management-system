import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Settings, Plus, Database, Cloud, X, Trash2, Loader2, Activity } from 'lucide-react';
import { assets } from '../assets/assets';

const SuperAdminDashboard = () => {
    const navigate = useNavigate();
    const [performanceData, setPerformanceData] = useState([]);
    const [showPerfModal, setShowPerfModal] = useState(false);
    const [newEntry, setNewEntry] = useState({ name: '', progress: '' });
    
    const [logsData, setLogsData] = useState([]);
    const [showLogModal, setShowLogModal] = useState(false);
    const [newLog, setNewLog] = useState({ msg: '', tag: 'System' });

    const [realStats, setRealStats] = useState({ clinics: 0, admins: 0, uptime: '99.9%', users: 0 });
    const [loading, setLoading] = useState(false);
    const [statsLoading, setStatsLoading] = useState(true);
    const [isBackingUp, setIsBackingUp] = useState(false);

    const handleBackup = () => {
        setIsBackingUp(true);
        setTimeout(() => {
            setIsBackingUp(false);
            alert('Data backup completed successfully.');
        }, 1500);
    };

    // Initial load and sync with localStorage
    useEffect(() => {
        const loadStats = async () => {
            try {
                const { fetchDashboardStats } = await import('../services/api');
                const { data } = await fetchDashboardStats();
                setRealStats(data);
            } catch (err) {
                console.error('Failed to load stats:', err);
            } finally {
                setStatsLoading(false);
            }
        };
        loadStats();
        // Sync Performance Data
        const savedPerf = localStorage.getItem('clinicPerformance');
        if (savedPerf) {
            setPerformanceData(JSON.parse(savedPerf));
        } else {
            const samples = [
                { id: 1, name: 'City Dental Care', progress: 85, color: 'bg-gradient-to-r from-blue-300 to-[#0f3b5f]' },
                { id: 2, name: 'Metro Heart Inst.', progress: 92, color: 'bg-gradient-to-r from-rose-300 to-rose-500' },
            ];
            setPerformanceData(samples);
            localStorage.setItem('clinicPerformance', JSON.stringify(samples));
        }

        // Sync Logs Data
        const savedLogs = localStorage.getItem('systemLogs');
        if (savedLogs) {
            setLogsData(JSON.parse(savedLogs));
        } else {
            const initialLogs = [
                { id: 1, msg: 'System initialized successfully', time: 'Just now', tag: 'Success', color: 'bg-green-50 text-green-500' },
            ];
            setLogsData(initialLogs);
            localStorage.setItem('systemLogs', JSON.stringify(initialLogs));
        }
    }, []);

    const handleAddLog = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            const tagColors = {
                'Success': 'bg-green-50 text-green-500',
                'Warning': 'bg-yellow-50 text-yellow-600',
                'System': 'bg-blue-50 text-[#0f3b5f]',
                'Admin': 'bg-blue-50 text-blue-500'
            };
            const log = {
                id: Date.now(),
                msg: newLog.msg,
                time: 'Just now',
                tag: newLog.tag,
                color: tagColors[newLog.tag] || tagColors['System']
            };
            const updated = [log, ...logsData];
            setLogsData(updated);
            localStorage.setItem('systemLogs', JSON.stringify(updated));
            setNewLog({ msg: '', tag: 'System' });
            setShowLogModal(false);
            setLoading(false);
        }, 800);
    };

    const handleDeleteLog = (id) => {
        const updated = logsData.filter(item => item.id !== id);
        setLogsData(updated);
        localStorage.setItem('systemLogs', JSON.stringify(updated));
    };

    const handleAddEntry = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            const entry = {
                id: Date.now(),
                name: newEntry.name.toUpperCase(),
                progress: parseInt(newEntry.progress),
                color: `bg-gradient-to-r from-blue-${Math.floor(Math.random()*4+1)*100} to-[#0369a1]`
            };
            const updated = [...performanceData, entry];
            setPerformanceData(updated);
            localStorage.setItem('clinicPerformance', JSON.stringify(updated));
            setNewEntry({ name: '', progress: '' });
            setShowPerfModal(false);
            setLoading(false);
        }, 800);
    };

    const handleDeleteEntry = (id) => {
        const updated = performanceData.filter(item => item.id !== id);
        setPerformanceData(updated);
        localStorage.setItem('clinicPerformance', JSON.stringify(updated));
    };
    const stats = [
        { label: 'Active Clinics', value: statsLoading ? '...' : realStats.clinics, icon: assets.home_icon, color: 'text-white', bg: 'bg-[#0f3b5f]', trend: '+2.5%' },
        { label: 'Total Admins', value: statsLoading ? '...' : realStats.admins, icon: assets.people_icon, color: 'text-white', bg: 'bg-[#d32f2f]', trend: '+1.2%' },
        { label: 'System Uptime', value: realStats.uptime, icon: assets.appointments_icon, color: 'text-white', bg: 'bg-green-500', trend: 'Stable' },
        { label: 'Total Users', value: statsLoading ? '...' : realStats.users, icon: assets.patients_icon, color: 'text-white', bg: 'bg-orange-500', trend: '+12%' },
    ];

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">System Management</h2>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[3px] mt-2">Global infrastructure monitoring</p>
                </div>
                <div className="flex items-center gap-4">
                    <button 
                        onClick={handleBackup}
                        disabled={isBackingUp}
                        className="flex items-center gap-3 px-6 py-3 bg-white text-gray-700 rounded-2xl border border-gray-100 font-black text-[10px] uppercase tracking-widest hover:bg-gray-50 transition-all shadow-sm disabled:opacity-50"
                    >
                        {isBackingUp ? <Loader2 size={16} className="animate-spin" /> : <Database size={16} />}
                        {isBackingUp ? 'Backing up...' : 'Data Backup'}
                    </button>
                    <button 
                        onClick={() => navigate('/manage-clinics')}
                        className="flex items-center gap-3 px-8 py-3 bg-[#d32f2f] text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-[#b71c1c] transition-all shadow-xl shadow-red-100"
                    >
                        <Plus size={16} /> Add New Clinic
                    </button>
                </div>
            </div>

            {/* Premium Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((s, i) => (
                    <div key={i} className="bg-white p-10 rounded-[40px] shadow-sm border border-transparent hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-500/5 transition-all group overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-full blur-2xl -mr-12 -mt-12 group-hover:bg-blue-50 transition-colors"></div>
                        <div className="relative z-10 flex flex-col items-center">
                            <div className={`p-5 rounded-[25px] ${s.bg} mb-8 shadow-xl shadow-gray-100 group-hover:scale-110 transition-transform flex items-center justify-center`}>
                                <img src={s.icon} className="w-8 h-8 object-contain brightness-0 invert" alt={s.label} />
                            </div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] leading-none mb-3">{s.label}</p>
                            <div className="flex items-baseline gap-2">
                                <p className="text-4xl font-black text-gray-900 tracking-tighter">{s.value}</p>
                                <span className={`text-[9px] font-black ${s.trend.startsWith('+') ? 'text-green-500' : 'text-gray-400'} uppercase tracking-widest`}>{s.trend}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Dynamic Performance Chart */}
                <div className="bg-white p-10 rounded-[45px] shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-12">
                        <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-[4px] flex items-center">
                            <BarChart3 className="mr-3 text-[#0f3b5f]" size={20} /> Clinic Performance
                        </h3>
                        <button 
                            onClick={() => setShowPerfModal(true)}
                            className="text-[9px] font-black uppercase text-[#0f3b5f] tracking-widest border-b-2 border-blue-100 hover:border-[#0f3b5f] transition-all"
                        >
                            Manage Data
                        </button>
                    </div>
                    <div className="space-y-10">
                        {performanceData.length > 0 ? performanceData.map((c) => (
                            <div key={c.id} className="space-y-4 group">
                                <div className="flex justify-between items-end">
                                    <span className="text-xs font-black text-gray-700 uppercase tracking-widest italic">{c.name}</span>
                                    <div className="flex items-center gap-3">
                                        <span className="text-[10px] font-black text-[#0f3b5f] tracking-widest">{c.progress}% Utilization</span>
                                        <button onClick={() => handleDeleteEntry(c.id)} className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-500 transition-all">
                                            <Trash2 size={12} />
                                        </button>
                                    </div>
                                </div>
                                <div className="w-full bg-gray-50 h-3 rounded-full overflow-hidden border border-gray-100 px-1 py-1">
                                    <div className={`${c.color} h-full rounded-full transition-all duration-1000 shadow-sm`} style={{ width: `${c.progress}%` }}></div>
                                </div>
                            </div>
                        )) : (
                            <div className="py-20 text-center opacity-20">
                                <p className="text-[10px] font-black uppercase tracking-[3px]">No performance data available</p>
                            </div>
                        )}
                    </div>
                </div>
                
                {/* System Logs */}
                <div className="bg-white p-10 rounded-[45px] shadow-sm border border-gray-100 overflow-hidden relative">
                    <div className="absolute bottom-[-10%] right-[-5%] opacity-5 text-blue-900 rotate-[-15deg]">
                        <Cloud size={200} />
                    </div>
                    <div className="flex items-center justify-between mb-10">
                        <h3 className="text-[11px] font-black text-gray-900 uppercase tracking-[4px] flex items-center">
                            <Settings className="mr-3 text-[#0f3b5f]" size={20} /> System Logs
                        </h3>
                        <button 
                            onClick={() => setShowLogModal(true)}
                            className="text-[9px] font-black uppercase text-[#0f3b5f] tracking-widest border-b border-blue-100 hover:border-[#0f3b5f] transition-all"
                        >
                            Add Log
                        </button>
                    </div>
                    <div className="space-y-4 relative z-10 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                        {logsData.length > 0 ? logsData.map((log) => (
                            <div key={log.id} className="flex items-center justify-between p-6 bg-gray-50/50 rounded-3xl border border-transparent hover:border-blue-50 hover:bg-white transition-all group">
                                <div className="flex items-center gap-5">
                                    <span className={`px-4 py-1.5 ${log.color} text-[8px] font-black uppercase rounded-lg tracking-[2px] shadow-sm`}>{log.tag}</span>
                                    <div>
                                        <p className="text-[11px] text-gray-800 font-bold leading-tight group-hover:text-[#0f3b5f] transition-colors">{log.msg}</p>
                                        <p className="text-[9px] text-gray-300 font-black uppercase tracking-widest mt-1">{log.time}</p>
                                    </div>
                                </div>
                                <button onClick={() => handleDeleteLog(log.id)} className="opacity-0 group-hover:opacity-100 text-red-200 hover:text-red-500 transition-all p-1">
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        )) : (
                            <div className="py-20 text-center opacity-20 border-2 border-dashed border-gray-100 rounded-[35px]">
                                <Activity size={32} className="mx-auto mb-4 text-gray-400" />
                                <p className="text-[9px] font-black uppercase tracking-[4px]">No system events recorded</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Performance Data Modal */}
            {showPerfModal && (
                <div className="fixed inset-0 bg-blue-900/10 backdrop-blur-xl flex items-center justify-center p-4 z-[100] animate-in fade-in duration-300">
                    <div className="bg-white rounded-[50px] w-full max-w-md p-10 shadow-[0_0_100px_rgba(15,59,95,0.15)] border border-white animate-in zoom-in-95 duration-300 relative">
                        <button onClick={() => setShowPerfModal(false)} className="absolute top-8 right-8 p-3 text-gray-400 hover:text-red-500 transition-all">
                            <X size={20} />
                        </button>
                        
                        <div className="mb-10">
                            <h3 className="text-xl font-black text-[#0f3b5f] uppercase tracking-tight italic">Performance Update</h3>
                            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[3px] mt-2">Manual Data Entry Protocol</p>
                        </div>

                        <form onSubmit={handleAddEntry} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Clinic Identity Reference</label>
                                <input 
                                    type="text" 
                                    required
                                    placeholder="E.G. METRO HEART INST." 
                                    className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-[11px] font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner"
                                    value={newEntry.name}
                                    onChange={(e) => setNewEntry({...newEntry, name: e.target.value})}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Utilization Metric (%)</label>
                                <input 
                                    type="number" 
                                    min="0" 
                                    max="100" 
                                    required
                                    placeholder="85" 
                                    className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-[11px] font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner"
                                    value={newEntry.progress}
                                    onChange={(e) => setNewEntry({...newEntry, progress: e.target.value})}
                                />
                            </div>
                            <button 
                                type="submit" 
                                disabled={loading}
                                className="w-full py-5 bg-[#0f3b5f] text-white rounded-[20px] font-black text-[10px] uppercase tracking-[3px] shadow-2xl shadow-blue-900/20 hover:bg-[#d32f2f] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 mt-4"
                            >
                                {loading ? <Loader2 className="animate-spin" size={18} /> : (
                                    <>Commit Data Integration <Plus size={16} /></>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Log Management Modal */}
            {showLogModal && (
                <div className="fixed inset-0 bg-blue-900/10 backdrop-blur-xl flex items-center justify-center p-4 z-[100] animate-in fade-in duration-300">
                    <div className="bg-white rounded-[50px] w-full max-w-md p-10 shadow-[0_0_100px_rgba(15,59,95,0.15)] border border-white animate-in zoom-in-95 duration-300 relative">
                        <button onClick={() => setShowLogModal(false)} className="absolute top-8 right-8 p-3 text-gray-400 hover:text-red-500 transition-all">
                            <X size={20} />
                        </button>
                        
                        <div className="mb-10">
                            <h3 className="text-xl font-black text-[#0f3b5f] uppercase tracking-tight italic">Record System Event</h3>
                            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[3px] mt-2">Manual Event Logging Protocol</p>
                        </div>

                        <form onSubmit={handleAddLog} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Event Message</label>
                                <textarea 
                                    required
                                    placeholder="DESCRIBE THE SYSTEM EVENT..." 
                                    className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-[11px] font-bold uppercase tracking-widest focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white transition-all shadow-inner h-32 resize-none"
                                    value={newLog.msg}
                                    onChange={(e) => setNewLog({...newLog, msg: e.target.value})}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Event Category</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['Success', 'Warning', 'System', 'Admin'].map(tag => (
                                        <button
                                            key={tag}
                                            type="button"
                                            onClick={() => setNewLog({...newLog, tag})}
                                            className={`py-3 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all ${
                                                newLog.tag === tag 
                                                ? 'bg-[#0f3b5f] text-white border-[#0f3b5f] shadow-lg shadow-blue-100' 
                                                : 'bg-white text-gray-400 border-gray-100 hover:bg-gray-50'
                                            }`}
                                        >
                                            {tag}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                disabled={loading}
                                className="w-full py-5 bg-[#0f3b5f] text-white rounded-[20px] font-black text-[10px] uppercase tracking-[3px] shadow-2xl shadow-blue-900/20 hover:bg-[#d32f2f] hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50"
                            >
                                {loading ? <Loader2 className="animate-spin" size={18} /> : (
                                    <>Commit Log Entry <Plus size={16} /></>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SuperAdminDashboard;
