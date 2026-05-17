import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, ChevronLeft, Home } from 'lucide-react';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-white flex items-center justify-center p-6 font-['Poppins']">
            <div className="max-w-md w-full text-center space-y-12">
                <div className="relative inline-block">
                    <div className="absolute inset-0 bg-blue-100 rounded-[50px] blur-3xl opacity-50 animate-pulse"></div>
                    <div className="relative h-40 w-40 bg-white border-4 border-gray-50 rounded-[50px] shadow-2xl flex items-center justify-center mx-auto group">
                        <ShieldAlert size={80} strokeWidth={1.5} className="text-[#0f3b5f] group-hover:rotate-12 transition-transform duration-500" />
                    </div>
                </div>

                <div className="space-y-4">
                    <h1 className="text-8xl font-black text-gray-900 tracking-tighter italic">404</h1>
                    <h2 className="text-xl font-black text-gray-400 uppercase tracking-[4px]">Access Restricted</h2>
                    <p className="text-gray-400 text-sm font-bold max-w-[280px] mx-auto italic">Protocol sequence not found. The requested medical record or department does not exist in our system.</p>
                </div>

                <div className="flex flex-col gap-4 pt-6">
                    <button 
                        onClick={() => navigate(-1)}
                        className="w-full py-5 bg-[#0f3b5f] text-white font-black rounded-[25px] shadow-2xl shadow-blue-200 hover:bg-[#1a5a8a] hover:-translate-y-1 transition-all uppercase tracking-[4px] text-[10px] active:scale-[0.98] flex items-center justify-center gap-3"
                    >
                        <ChevronLeft size={18} /> Restore Previous State
                    </button>
                    <button 
                        onClick={() => navigate('/')}
                        className="w-full py-5 bg-white text-gray-400 border-2 border-gray-100 font-black rounded-[25px] hover:bg-gray-50 transition-all uppercase tracking-[4px] text-[10px] flex items-center justify-center gap-3"
                    >
                        <Home size={18} /> Return To Root
                    </button>
                </div>

                <p className="text-[9px] text-gray-300 font-black uppercase tracking-[3px] italic">Error Code: ERR_PRO_NOT_FOUND</p>
            </div>
        </div>
    );
};

export default NotFound;
