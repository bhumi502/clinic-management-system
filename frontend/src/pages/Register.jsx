import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../services/api';
import logo from '../assets/logo.jpg';
import { User, Mail, Lock, Loader2, Plus, ChevronRight } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: 'patient'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log('Registration attempt started:', formData);
        
        // Validate form
        if (!formData.name.trim() || !formData.email.trim() || !formData.password.trim()) {
            setError('All fields are required');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters long');
            return;
        }

        setLoading(true);
        setError('');
        try {
            const { data } = await register(formData);
            console.log('Registration successful:', data);
            localStorage.setItem('userInfo', JSON.stringify(data));
            if (data.role === 'super_admin') navigate('/super-admin');
            else if (data.role === 'admin') navigate('/admin');
            else navigate('/patient');
        } catch (err) {
            console.error('Registration error:', err);
            const message = err.response?.data?.message 
                || err.message 
                || 'Registration failed. Please try again. Ensure the backend server is running.';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] p-6 font-['Poppins']">
            <div className="w-full max-w-[900px] bg-white rounded-[40px] shadow-[0_20px_50px_rgba(15,59,95,0.1)] overflow-hidden flex flex-col md:flex-row min-h-[650px]">
                
                {/* Left Panel - Brand Aesthetic */}
                <div className="w-full md:w-[45%] bg-[#0f3b5f] p-12 flex flex-col justify-between relative overflow-hidden">
                    {/* Abstract Decorative Elements */}
                    <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                        <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
                        <div className="absolute bottom-20 right-10 w-40 h-40 bg-[#d32f2f]/10 rounded-full blur-2xl"></div>
                    </div>

                    <div className="relative z-10">
                        <div className="w-20 h-20 mb-8 p-3 bg-white rounded-2xl shadow-2xl">
                            <img src={logo} alt="Logo" className="w-full h-full object-contain" />
                        </div>
                        <h2 className="text-4xl font-black text-white leading-tight tracking-tight mb-4">
                            Join Modern <br /> Care Today
                        </h2>
                        <div className="w-12 h-1.5 bg-[#d32f2f] rounded-full mb-8"></div>
                        <p className="text-white/60 text-sm font-medium leading-relaxed max-w-[240px]">
                            Secure access to your family's medical history and clinical services.
                        </p>
                    </div>

                    <div className="relative z-10">
                        <p className="text-white/40 text-[10px] font-bold uppercase tracking-[3px] mb-4">Already a member?</p>
                        <Link to="/login" className="inline-flex items-center gap-2 px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold text-xs uppercase tracking-widest transition-all">
                            Sign In <ChevronRight size={14} />
                        </Link>
                    </div>
                </div>

                {/* Right Panel - Form */}
                <div className="w-full md:w-[55%] p-10 md:p-14 flex flex-col justify-center">
                    <div className="mb-10">
                        <h1 className="text-2xl font-black text-[#0f3b5f] uppercase tracking-tight italic">Create Profile</h1>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[3px] mt-2">Family Medicine Registration</p>
                    </div>

                    {error && (
                        <div className="mb-8 p-4 text-[11px] font-bold text-[#d32f2f] bg-red-50 rounded-2xl border border-red-100 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#d32f2f] animate-pulse"></div>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} noValidate className="space-y-6">
                        <div className="grid grid-cols-1 gap-6">
                            <div className="relative group">
                                <div className="absolute left-0 bottom-4 text-gray-400 group-focus-within:text-[#0f3b5f] transition-colors">
                                    <User size={18} strokeWidth={2.5} />
                                </div>
                                <input
                                    type="text"
                                    required
                                    className="w-full pl-8 pr-4 py-4 bg-transparent border-b-2 border-gray-100 focus:border-[#0f3b5f] outline-none text-sm font-bold text-gray-700 transition-all placeholder:text-gray-300"
                                    placeholder="Full Legal Name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                                />
                            </div>

                            <div className="relative group">
                                <div className="absolute left-0 bottom-4 text-gray-400 group-focus-within:text-[#0f3b5f] transition-colors">
                                    <Mail size={18} strokeWidth={2.5} />
                                </div>
                                <input
                                    type="email"
                                    required
                                    className="w-full pl-8 pr-4 py-4 bg-transparent border-b-2 border-gray-100 focus:border-[#0f3b5f] outline-none text-sm font-bold text-gray-700 transition-all placeholder:text-gray-300"
                                    placeholder="Email Address"
                                    value={formData.email}
                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                />
                            </div>

                            <div className="relative group">
                                <div className="absolute left-0 bottom-4 text-gray-400 group-focus-within:text-[#0f3b5f] transition-colors">
                                    <Lock size={18} strokeWidth={2.5} />
                                </div>
                                <input
                                    type="password"
                                    required
                                    className="w-full pl-8 pr-4 py-4 bg-transparent border-b-2 border-gray-100 focus:border-[#0f3b5f] outline-none text-sm font-bold text-gray-700 transition-all placeholder:text-gray-300"
                                    placeholder="Secure Password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                                />
                            </div>
                        </div>

                        <div className="space-y-4 pt-4">
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-[3px] px-1">Access Level</label>
                            <div className="flex flex-wrap gap-2">
                                {['patient', 'admin', 'super_admin'].map(role => (
                                    <button
                                        key={role}
                                        type="button"
                                        onClick={() => setFormData({...formData, role})}
                                        className={`px-5 py-2.5 text-[9px] font-black rounded-xl border-2 transition-all uppercase tracking-widest ${
                                            formData.role === role 
                                            ? 'bg-[#0f3b5f] text-white border-[#0f3b5f] shadow-lg shadow-blue-900/10' 
                                            : 'bg-transparent text-gray-400 border-gray-50 hover:border-[#0f3b5f]/20 hover:text-[#0f3b5f]'
                                        }`}
                                    >
                                        {role.replace('_', ' ')}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="pt-8">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-5 bg-[#0f3b5f] text-white font-black rounded-2xl shadow-xl shadow-[#0f3b5f]/20 hover:bg-[#d32f2f] hover:-translate-y-1 active:translate-y-0 transition-all duration-300 disabled:opacity-50 text-[11px] uppercase tracking-[4px] flex items-center justify-center gap-3 group"
                            >
                                {loading ? <Loader2 className="animate-spin" size={18} /> : (
                                    <>
                                        Commit Registration
                                        <Plus size={16} className="group-hover:rotate-90 transition-transform duration-500" />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Register;
