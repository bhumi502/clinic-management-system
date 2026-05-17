import React from 'react';
import { NavLink } from 'react-router-dom';
import { Settings, Plus } from 'lucide-react';
import { assets } from '../assets/assets';

const Sidebar = ({ role }) => {
    const links = {
        super_admin: [
            { name: 'Dashboard', path: '/super-admin', icon: assets.home_icon },
            { name: 'Admins', path: '/manage-admins', icon: assets.people_icon },
            { name: 'Clinics', path: '/manage-clinics', icon: assets.home_icon },
            { name: 'Doctors', path: '/manage-doctors', icon: assets.doctor_icon },
            { name: 'Appointments', path: '/appointments', icon: assets.appointment_icon },
            { name: 'Billing', path: '/billing', icon: assets.list_icon },
        ],
        admin: [
            { name: 'Dashboard', path: '/admin', icon: assets.home_icon },
            { name: 'Appointments', path: '/appointments', icon: assets.appointment_icon },
            { name: 'Patients', path: '/manage-patients', icon: assets.patients_icon },
            { name: 'Doctors', path: '/manage-doctors', icon: assets.doctor_icon },
            { name: 'Billing', path: '/billing', icon: assets.list_icon },
        ],
        patient: [
            { name: 'Dashboard', path: '/patient', icon: assets.home_icon },
            { name: 'Book Visit', path: '/book-appointment', icon: assets.appointment_icon },
            { name: 'My History', path: '/appointments', icon: assets.list_icon },
            { name: 'Bills', path: '/billing', icon: assets.earning_icon },
        ]
    };

    const activeStyle = "flex items-center px-8 py-4 bg-white/10 text-white font-black text-xs uppercase tracking-[2px] transition-all border-l-4 border-[#d32f2f] shadow-inner";
    const inactiveStyle = "flex items-center px-8 py-4 text-white/50 hover:text-white hover:bg-white/5 transition-all font-black text-xs uppercase tracking-[2px] border-l-4 border-transparent";

    return (
        <aside className="w-72 bg-[#0f3b5f] text-white hidden md:flex flex-col min-h-screen sticky top-0 shadow-2xl">
            <div className="py-12 flex flex-col h-full">
                {/* Logo Section */}
                <div className="px-8 mb-16 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center p-1.5 shadow-xl border border-white/20 relative group overflow-hidden">
                        <img 
                            src={assets.admin_logo} 
                            alt="Logo" 
                            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110" 
                        />
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#d32f2f] rounded-full flex items-center justify-center border-2 border-[#0f3b5f]">
                            <Plus size={8} className="text-white font-bold" />
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-black tracking-tight leading-none">Modern Care</span>
                        <span className="text-[8px] font-bold tracking-[3px] uppercase text-[#d32f2f] mt-1">Family Medicine</span>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1">
                    {links[role]?.map((link) => (
                        <NavLink 
                            key={link.path} 
                            to={link.path}
                            className={({ isActive }) => isActive ? activeStyle : inactiveStyle}
                        >
                            <img src={link.icon} className="w-5 h-5 mr-4 opacity-70 group-hover:opacity-100 transition-opacity" alt={link.name} />
                            {link.name}
                        </NavLink>
                    ))}
                </nav>

                {/* Settings & Pro Upgrade */}
                <div className="px-6 space-y-6">
                    <button 
                        onClick={() => alert('Settings module is currently under development.')}
                        className="flex items-center w-full px-4 py-3 rounded-2xl transition-all font-bold text-xs uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/5"
                    >
                        <Settings className="mr-3" size={18} />
                        Settings
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
