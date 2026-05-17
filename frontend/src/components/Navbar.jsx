import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Bell, LogOut, Search, ChevronDown, Check, X, Clock } from 'lucide-react';
import { assets } from '../assets/assets';
import ProfileModal from './ProfileModal';
import { fetchNotifications, markNotificationAsRead } from '../services/api';

const Navbar = ({ user }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [search, setSearch] = useState('');
    const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const [unreadCount, setUnreadCount] = useState(0);
    const debounceRef = useRef(null);
    const notificationRef = useRef(null);

    // Logout
    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    // Global Search Logic
    const applySearch = (query) => {
        const currentPath = location.pathname;
        if (!query) {
            navigate(currentPath, { replace: true });
            return;
        }
        navigate(`${currentPath}?q=${encodeURIComponent(query)}`);
    };

    const handleSearchKey = (e) => {
        if (e.key !== 'Enter') return;
        applySearch(search.trim());
    };

    const handleSearchChange = (value) => {
        setSearch(value);
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => applySearch(value.trim()), 550);
    };

    // Load unread count on mount
    useEffect(() => {
        const loadCounts = async () => {
            try {
                const { data } = await fetchNotifications();
                setNotifications(data);
                setUnreadCount(data.filter(n => !n.isRead).length);
            } catch (err) {
                console.error('Failed to load notifications:', err);
            }
        };
        loadCounts();
        const interval = setInterval(loadCounts, 30000); // Pulse every 30s
        return () => clearInterval(interval);
    }, []);

    // Sync search bar with URL
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        setSearch(params.get('q') || '');
    }, [location.search]);

    // Handle clicking outside dropdowns
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (notificationRef.current && !notificationRef.current.contains(event.target)) {
                setIsNotificationOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleNotifications = async () => {
        setIsNotificationOpen(!isNotificationOpen);
        if (!isNotificationOpen) {
            try {
                const { data } = await fetchNotifications();
                setNotifications(data);
                setUnreadCount(data.filter(n => !n.isRead).length);
            } catch (err) {
                console.error('Failed to fetch notifications:', err);
            }
        }
    };

    const handleMarkAsRead = async (id) => {
        try {
            await markNotificationAsRead(id);
            setNotifications(prev => prev.map(n => n._id === id ? { ...n, isRead: true } : n));
            setUnreadCount(prev => Math.max(0, prev - 1));
        } catch (err) {
            console.error('Failed to mark notification as read:', err);
        }
    };

    return (
        <header className="flex items-center justify-between px-10 py-6 bg-white sticky top-0 z-40">
            {/* Branding Logo */}
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => navigate('/')}>
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center p-1 shadow-sm border border-gray-100 group-hover:border-[#0f3b5f]/30 transition-all">
                    <img src={assets.admin_logo} alt="MC" className="w-full h-full object-contain" />
                </div>
                <div className="flex flex-col">
                    <span className="text-sm font-black text-[#0f3b5f] tracking-tight leading-none">Modern Care</span>
                    <span className="text-[8px] font-bold text-[#d32f2f] uppercase tracking-[2px]">Family Medicine</span>
                </div>
            </div>
            
            <div className="flex-1 flex justify-end items-center space-x-8">
                {/* Search Bar */}
                <div className="flex items-center bg-gray-50 px-4 py-2 rounded-full border border-gray-100 md:w-64">
                    <Search size={16} className="text-gray-400 mr-2" />
                    <input
                        type="text"
                        placeholder="Search records..."
                        value={search}
                        onChange={(e) => handleSearchChange(e.target.value)}
                        onKeyDown={handleSearchKey}
                        className="bg-transparent border-none outline-none text-[10px] font-bold uppercase tracking-widest text-gray-500 w-full"
                    />
                </div>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-1">
                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">EN</span>
                        <ChevronDown size={14} className="text-gray-300" />
                    </div>

                    {/* Notification System */}
                    <div className="relative" ref={notificationRef}>
                        <button 
                            onClick={toggleNotifications}
                            className={`relative p-2 transition-all rounded-xl ${isNotificationOpen ? 'bg-gray-100 text-[#0f3b5f]' : 'text-gray-400 hover:text-[#0f3b5f]'}`}
                        >
                            <Bell size={20} />
                            {unreadCount > 0 && (
                                <div className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#d32f2f] rounded-full border-2 border-white flex items-center justify-center">
                                    <span className="text-[7px] text-white font-black">{unreadCount > 9 ? '9+' : unreadCount}</span>
                                </div>
                            )}
                        </button>

                        {/* Dropdown */}
                        {isNotificationOpen && (
                            <div className="absolute right-0 mt-4 w-96 bg-white rounded-[35px] shadow-[0_25px_70px_rgba(15,59,95,0.15)] border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
                                <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-white">
                                    <h3 className="text-[11px] font-black uppercase tracking-[3px] text-[#0f3b5f]">Activity Stream</h3>
                                    <span className="px-3 py-1 bg-blue-50 text-[#0f3b5f] text-[9px] font-black rounded-full uppercase tracking-widest">{unreadCount} New</span>
                                </div>

                                <div className="max-h-[450px] overflow-y-auto bg-white custom-scrollbar">
                                    {notifications.length > 0 ? (
                                        <div className="divide-y divide-gray-50">
                                            {notifications.map((notif) => (
                                                <div 
                                                    key={notif._id}
                                                    onClick={() => !notif.isRead && handleMarkAsRead(notif._id)}
                                                    className={`p-6 hover:bg-blue-50/20 transition-all cursor-pointer group flex gap-4 ${!notif.isRead ? 'bg-blue-50/5' : ''}`}
                                                >
                                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${!notif.isRead ? 'bg-[#0f3b5f] text-white shadow-lg shadow-blue-900/20' : 'bg-gray-100 text-gray-400'}`}>
                                                        {notif.type === 'appointment' ? <Clock size={16} /> : <Check size={16} />}
                                                    </div>
                                                    <div className="flex-1">
                                                        <div className="flex justify-between items-start mb-1">
                                                            <p className={`text-[12px] leading-tight ${!notif.isRead ? 'font-black text-[#0f3b5f]' : 'font-bold text-gray-500'}`}>
                                                                {notif.message}
                                                            </p>
                                                            {!notif.isRead && <div className="w-2 h-2 bg-[#d32f2f] rounded-full mt-1.5 shrink-0"></div>}
                                                        </div>
                                                        <p className="text-[9px] font-black text-gray-300 uppercase tracking-widest flex items-center gap-2">
                                                            SYSTEM_PROTOCOL &nbsp;·&nbsp; {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="p-16 text-center opacity-20 select-none">
                                            <Bell size={48} className="mx-auto mb-4" />
                                            <p className="text-[10px] font-black uppercase tracking-[4px]">Protocols Silent</p>
                                        </div>
                                    )}
                                </div>

                                <div className="p-6 bg-gray-50/50 border-t border-gray-100 text-center">
                                    <button className="text-[9px] font-black uppercase tracking-[3px] text-gray-400 hover:text-[#0f3b5f] transition-all">
                                        Archive All Alerts
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center space-x-3 pl-6 border-l border-gray-100">
                         <button
                            onClick={() => setIsProfileModalOpen(true)}
                            className="w-10 h-10 rounded-2xl bg-gray-100 overflow-hidden border border-gray-200 hover:border-[#d32f2f] transition-all cursor-pointer"
                        >
                             {user?.profilePhoto ? (
                                 <img src={user.profilePhoto} alt={user.name} className="w-full h-full object-cover" />
                             ) : (
                                 <div className="w-full h-full flex items-center justify-center text-[#0f3b5f] font-black italic">
                                     {user?.name?.charAt(0)}
                                 </div>
                             )}
                         </button>
                         <button 
                            onClick={handleLogout}
                            className="p-2 text-gray-300 hover:text-red-500 transition-all font-black uppercase text-[10px] tracking-widest flex items-center gap-2"
                        >
                            <LogOut size={16} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Profile Modal */}
            <ProfileModal 
                isOpen={isProfileModalOpen}
                onClose={() => setIsProfileModalOpen(false)}
                user={user}
            />
        </header>
    );
};

export default Navbar;
