import React, { useState, useEffect } from 'react';
import { fetchDoctors, bookAppointment } from '../services/api';
import { Calendar, User, Clipboard, CheckCircle, Loader2, Heart, Activity, Shield, ChevronRight } from 'lucide-react';
import Toast from '../components/Toast';

const BookAppointment = () => {
    const [doctors, setDoctors] = useState([]);
    const [formData, setFormData] = useState({
        doctorId: '',
        appointmentDate: '',
        reason: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        const load = async () => {
            try {
                const { data } = await fetchDoctors();
                setDoctors(data);
            } catch (err) {
                setToast({ message: 'Failed to synchronize physician directory', type: 'error' });
            }
        };
        load();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await bookAppointment(formData);
            setSuccess(true);
            setFormData({ doctorId: '', appointmentDate: '', reason: '' });
        } catch (err) {
            setToast({ message: 'Clinical session reservation failed', type: 'error' });
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center p-6 animate-in fade-in duration-1000">
                <div className="max-w-md w-full bg-white p-16 rounded-[60px] shadow-[0_40px_100px_rgba(15,59,95,0.12)] text-center border border-white flex flex-col items-center animate-in zoom-in-95 duration-500 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-48 h-48 bg-blue-50 rounded-full blur-[80px] -mr-24 -mt-24 opacity-60"></div>
                    <div className="h-32 w-32 bg-gradient-to-br from-blue-50 to-white text-[#0f3b5f] rounded-[40px] flex items-center justify-center mb-12 border border-blue-100 shadow-xl shadow-blue-100/50 relative z-10">
                        <CheckCircle size={64} strokeWidth={1.5} className="animate-in zoom-in duration-700 delay-300" />
                    </div>
                    <h2 className="text-4xl font-black text-gray-900 mb-6 tracking-tight uppercase italic relative z-10">Protocol Sent</h2>
                    <p className="text-gray-400 text-[11px] font-black uppercase tracking-[3px] leading-relaxed mb-14 px-4 relative z-10">Your clinical engagement request is now queued for physician authentication.</p>
                    <button 
                        onClick={() => setSuccess(false)}
                        className="w-full py-6 bg-gradient-to-r from-[#0f3b5f] to-[#1a5a8a] text-white font-black rounded-[25px] shadow-2xl shadow-blue-200 hover:shadow-[0_20px_40px_rgba(15,59,95,0.3)] transition-all uppercase tracking-[5px] text-[10px] active:scale-[0.98] relative z-10"
                    >
                        New Reservation
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto space-y-16 py-10 animate-in fade-in slide-in-from-bottom-6 duration-1000">
            {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

            <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-3 px-6 py-2 bg-blue-50 text-[#0f3b5f] rounded-full border border-blue-100 mb-4">
                    <Heart size={14} className="animate-pulse" />
                    <span className="text-[9px] font-black uppercase tracking-[3px]">Member Priority Access</span>
                </div>
                <h2 className="text-4xl font-black text-gray-900 tracking-tight uppercase italic underline decoration-[8px] decoration-[#0f3b5f]/10 underline-offset-[16px]">Reserve Clinical Session</h2>
                <p className="text-gray-400 font-bold text-[10px] uppercase tracking-[4px]">Initiate your direct engagement with healthcare specialists</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white p-16 rounded-[60px] shadow-[0_4px_60px_rgba(0,0,0,0.02)] border border-gray-100 space-y-12 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/40 rounded-full -mr-32 -mt-32 blur-[100px] transition-all group-hover:bg-blue-100/50"></div>
                
                <div className="space-y-12 relative z-10">
                    <div className="space-y-4">
                        <label className="text-[10px] font-black text-gray-300 uppercase tracking-[4px] ml-1 flex items-center italic">
                            <Activity className="mr-4 text-[#0f3b5f]" size={16} /> 01. Select Healthcare Specialist
                        </label>
                        <select 
                            required
                            className="w-full px-8 py-6 bg-gray-50/50 border border-transparent rounded-[28px] text-[11px] font-black uppercase tracking-widest text-gray-700 focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white focus:ring-[20px] focus:ring-[#0f3b5f]/5 transition-all appearance-none cursor-pointer shadow-inner"
                            value={formData.doctorId}
                            onChange={(e) => setFormData({...formData, doctorId: e.target.value})}
                        >
                            <option value="" disabled className="text-gray-300">Browse medical directory...</option>
                            {doctors.map(dr => (
                                <option key={dr._id} value={dr._id}>
                                    DR. {dr.user?.name} — {dr.specialization} (₹{dr.fees.toLocaleString('en-IN')})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-4">
                        <label className="text-[10px] font-black text-gray-300 uppercase tracking-[4px] ml-1 flex items-center italic">
                            <Calendar className="mr-4 text-[#0f3b5f]" size={16} /> 02. Protocol Timeline
                        </label>
                        <input 
                            type="datetime-local" 
                            required
                            className="w-full px-8 py-6 bg-gray-50/50 border border-transparent rounded-[28px] text-[11px] font-black uppercase tracking-widest text-gray-700 focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white focus:ring-[20px] focus:ring-[#0f3b5f]/5 transition-all shadow-inner"
                            value={formData.appointmentDate}
                            onChange={(e) => setFormData({...formData, appointmentDate: e.target.value})}
                        />
                    </div>

                    <div className="space-y-4">
                        <label className="text-[10px] font-black text-gray-300 uppercase tracking-[4px] ml-1 flex items-center italic">
                            <Shield className="mr-4 text-[#0f3b5f]" size={16} /> 03. Engagement Context
                        </label>
                        <textarea 
                            rows="4"
                            className="w-full px-8 py-7 bg-gray-50/50 border border-transparent rounded-[35px] text-[11px] font-black uppercase tracking-widest text-gray-700 focus:outline-none focus:border-[#0f3b5f]/30 focus:bg-white focus:ring-[20px] focus:ring-[#0f3b5f]/5 transition-all resize-none shadow-inner"
                            placeholder="State the clinical objective for this session..."
                            value={formData.reason}
                            onChange={(e) => setFormData({...formData, reason: e.target.value})}
                        ></textarea>
                    </div>
                </div>

                <div className="pt-6 relative z-10">
                    <button 
                        disabled={loading}
                        className="w-full py-7 bg-gradient-to-r from-[#0f3b5f] to-[#1a5a8a] text-white font-black rounded-[30px] shadow-2xl shadow-blue-200 hover:shadow-[0_25px_50px_rgba(15,59,95,0.35)] hover:-translate-y-1 transition-all disabled:opacity-50 uppercase tracking-[6px] text-[11px] active:scale-[0.98] flex items-center justify-center group/btn"
                    >
                        {loading ? <Loader2 className="animate-spin" size={24} /> : (
                            <>Confirm Engagement <ChevronRight className="ml-3 group-hover:translate-x-2 transition-transform" size={18} /></>
                        )}
                    </button>
                    <div className="flex items-center justify-center gap-3 mt-10 opacity-30">
                        <div className="h-px w-8 bg-gray-400"></div>
                        <p className="text-[9px] text-gray-400 font-black uppercase tracking-[4px] italic text-center">Encrypted Protocol Handshake</p>
                        <div className="h-px w-8 bg-gray-400"></div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default BookAppointment;
