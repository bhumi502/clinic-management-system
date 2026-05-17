import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Calendar, User, Search, MapPin, Hospital, Activity } from 'lucide-react';
import { assets } from '../assets/assets';
import { fetchDoctors } from '../services/api';
import Footer from '../components/Footer';

const Home = () => {
    const navigate = useNavigate();
    const [doctors, setDoctors] = useState([]);

    useEffect(() => {
        const loadDoctors = async () => {
            try {
                const { data } = await fetchDoctors();
                setDoctors(data.slice(0, 8)); // Show top 8
            } catch (err) {
                console.error(err);
            }
        };
        loadDoctors();
    }, []);

    const specialities = [
        { name: 'General physician', image: assets.doctor_icon },
        { name: 'Gynecologist', image: assets.people_icon },
        { name: 'Dermatologist', image: assets.patients_icon },
        { name: 'Pediatricians', image: assets.appointments_icon },
        { name: 'Neurologist', image: assets.home_icon },
        { name: 'Gastroenterologist', image: assets.list_icon },
    ];

    return (
        <div className="max-width-container pb-32">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-[#0f3b5f] via-[#0f3b5f] to-[#1a5a8a] rounded-[45px] px-8 md:px-24 py-24 text-white flex flex-col md:flex-row items-center justify-between gap-16 mt-8 relative overflow-hidden shadow-2xl shadow-blue-900/10 font-['Poppins']">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white/10 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-900/10 rounded-full blur-[100px]"></div>
                </div>

                <div className="md:w-3/5 space-y-10 z-10">
                    <div className="inline-flex items-center px-5 py-2.5 bg-white/20 backdrop-blur-md rounded-full border border-white/30">
                        <Activity className="text-white mr-3" size={16} />
                        <span className="text-[10px] font-black uppercase tracking-[3px]">World-class Healthcare</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
                        Modern Care <br /> <span className="text-blue-100">Family Medicine</span> <br /> Simplified.
                    </h1>
                    <p className="text-lg text-blue-50/90 leading-relaxed max-w-xl font-medium">
                        Connect with top-tier medical specialists through our modern, 
                        seamless healthcare platform. Experience the future of clinic management.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
                        <button 
                            onClick={() => navigate('/login')}
                            className="w-full sm:w-auto bg-white text-[#0f3b5f] px-10 py-5 rounded-[22px] font-black uppercase tracking-[2px] text-xs flex items-center justify-center gap-3 hover:bg-blue-50 transition-all shadow-xl shadow-blue-900/20 active:scale-[0.98]"
                        >
                            Get Started <ChevronRight size={18} />
                        </button>
                        <div className="flex -space-x-3">
                            {[1,2,3,4].map(i => (
                                <div key={i} className="w-12 h-12 rounded-2xl border-4 border-[#0f3b5f] bg-blue-400 overflow-hidden shadow-lg">
                                     <User size={24} className="mt-4 ml-2.5 text-white/40" />
                                </div>
                            ))}
                            <div className="w-12 h-12 rounded-2xl border-4 border-[#0f3b5f] bg-white flex items-center justify-center text-[10px] font-black text-[#0f3b5f] shadow-lg">
                                +2k
                            </div>
                        </div>
                    </div>
                </div>

                <div className="md:w-2/5 flex justify-center md:justify-end relative">
                     <div className="relative z-10 w-[320px] h-[400px] bg-white/10 backdrop-blur-2xl rounded-[45px] flex items-center justify-center border border-white/20 shadow-2xl overflow-hidden group">
                         <div className="text-white/10 text-[180px] font-black select-none pointer-events-none group-hover:scale-110 transition-transform duration-700">🏥</div>
                         <div className="absolute top-12 right-[-15px] bg-white p-5 rounded-[25px] shadow-2xl flex items-center gap-4 animate-bounce-slow border border-gray-50">
                             <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#0f3b5f] shadow-inner">
                                 <Calendar size={20} />
                             </div>
                             <div>
                                 <p className="text-[10px] font-black text-gray-800 uppercase tracking-widest">Next Available</p>
                                 <p className="text-xs font-bold text-[#d32f2f] mt-0.5">Today, 10:30 AM</p>
                             </div>
                         </div>
                         <div className="absolute bottom-12 left-[-15px] bg-white p-5 rounded-[25px] shadow-2xl flex items-center gap-4 border border-gray-50">
                             <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-500 shadow-inner">
                                 <Activity size={20} />
                             </div>
                             <div>
                                 <p className="text-[10px] font-black text-gray-800 uppercase tracking-widest">Platform Status</p>
                                 <p className="text-xs font-bold text-green-500 mt-0.5">Live & Active</p>
                             </div>
                         </div>
                     </div>
                </div>
            </div>

            {/* Speciality Section */}
            <div className="mt-32 text-center space-y-6">
                <div className="space-y-3 font-['Poppins']">
                    <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">Explore Our Services</h2>
                    <div className="w-20 h-1.5 bg-[#d32f2f] mx-auto rounded-full"></div>
                </div>
                <p className="text-gray-400 max-w-lg mx-auto font-medium text-sm leading-relaxed">Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.</p>
                <div className="flex flex-wrap justify-center gap-10 mt-16 px-4">
                    {specialities.map((spec) => (
                        <div 
                            key={spec.name} 
                            className="flex flex-col items-center gap-5 cursor-pointer group hover:-translate-y-3 transition-all p-6 bg-white rounded-[35px] border border-transparent hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-500/5 min-w-[160px]"
                        >
                            <div className="w-24 h-24 rounded-3xl bg-blue-50/50 flex items-center justify-center group-hover:bg-gradient-to-br from-[#0f3b5f] to-[#1a5a8a] transition-all shadow-inner border border-blue-100/30">
                                <img src={spec.image} alt={spec.name} className="w-12 h-12 group-hover:brightness-0 group-hover:invert transition-all group-hover:scale-110 duration-500" />
                            </div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-[2px] group-hover:text-[#0f3b5f] transition-colors">{spec.name}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Top Doctors Section */}
            <div className="mt-40 space-y-12">
                <div className="text-center space-y-4">
                    <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tight">Meet Our Specialists</h2>
                    <p className="text-gray-400 max-w-md mx-auto font-medium text-sm">Simply browse through our extensive list of trusted doctors.</p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 pt-12 px-4">
                    {doctors.map((dr) => (
                            <div 
                                key={dr._id}
                                className="bg-white border border-gray-100 rounded-[40px] overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-2 transition-all group"
                            >
                                <div className="h-72 bg-gradient-to-b from-blue-50/50 to-white flex items-center justify-center overflow-hidden relative">
                                     <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-[#0f3b5f]/5 transition-all"></div>
                                 {dr.user?.profilePhoto ? (
                                     <img src={dr.user.profilePhoto} alt={dr.user.name} className="w-full h-full object-cover group-hover:scale-110 transition-all duration-1000" />
                                 ) : (
                                     <User size={120} strokeWidth={0.5} className="text-[#94A3B8]" />
                                 )}
                                 <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-white/90 backdrop-blur-md px-4 py-2 rounded-2xl shadow-lg border border-white/50">
                                     <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div> 
                                     <span className="text-[9px] text-gray-800 font-black uppercase tracking-widest">Online</span>
                                 </div>
                            </div>
                            <div className="p-8 space-y-2">
                                <h3 className="font-black text-gray-800 truncate text-lg group-hover:text-[#0f3b5f] transition-colors">Dr. {dr.user?.name}</h3>
                                <div className="flex items-center text-[#0f3b5f]/60 space-x-2">
                                    <Activity size={14} />
                                    <p className="text-[10px] font-black uppercase tracking-widest">{dr.specialization}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center mt-20">
                     <button 
                        onClick={() => navigate('/login')}
                        className="bg-white text-[#d32f2f] px-12 py-4 rounded-2xl font-black uppercase tracking-[3px] text-[10px] hover:bg-red-50 transition-all border border-red-100 shadow-xl shadow-red-100/50 active:scale-95"
                    >
                        View More Physicians
                    </button>
                </div>
            </div>

            {/* Banner Section */}
            <div className="mt-40 bg-gradient-to-r from-[#0f3b5f] to-[#1a5a8a] rounded-[45px] px-8 md:px-24 py-24 text-white flex flex-col md:flex-row items-center justify-between gap-16 overflow-hidden relative shadow-2xl shadow-blue-900/10 font-['Poppins']">
                <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-white/10 rounded-full blur-[100px]"></div>
                    <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[80px]"></div>
                </div>

                <div className="md:w-3/5 space-y-10 z-10">
                    <h2 className="text-4xl md:text-6xl font-black leading-tight tracking-tight">
                        Start Your Health <br /> Journey With Us Today
                    </h2>
                    <p className="text-lg text-blue-50 max-w-md font-medium">Join over 2,000+ happy patients who trust Modern Care for their family healthcare needs.</p>
                    <button 
                        onClick={() => navigate('/register')}
                        className="bg-white text-[#0f3b5f] px-10 py-5 rounded-[22px] font-black uppercase tracking-[3px] text-[10px] hover:bg-blue-50 shadow-2xl shadow-blue-900/20 transition-all active:scale-[0.98]"
                    >
                        Create Your Account
                    </button>
                </div>
                <div className="hidden md:block absolute right-24 bottom-[-60px] opacity-10 rotate-[-15deg] pointer-events-none">
                     <Hospital size={400} strokeWidth={1} />
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default Home;
