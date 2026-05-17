import React from 'react';
import { X, Mail, Phone, MapPin, Calendar, User } from 'lucide-react';
import Footer from './Footer';

const ProfileModal = ({ isOpen, onClose, user }) => {
    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div 
                className="fixed inset-0 bg-black/50 z-40 transition-opacity"
                onClick={onClose}
            />
            
            {/* Modal Container */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
                    {/* Modal Header */}
                    <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-gradient-to-r from-[#0f3b5f] to-[#1a5a8f]">
                        <h2 className="text-2xl font-black text-white uppercase tracking-wider">Profile</h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                        >
                            <X size={24} className="text-white" />
                        </button>
                    </div>

                    {/* Modal Content */}
                    <div className="flex-1 overflow-y-auto">
                        {/* Profile Info Section */}
                        <div className="p-8 bg-gray-50">
                            <div className="flex flex-col items-center mb-8">
                                {/* Profile Avatar */}
                                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#0f3b5f] to-[#d32f2f] flex items-center justify-center text-white text-3xl font-black mb-4 border-4 border-white shadow-lg">
                                    {user?.name?.charAt(0).toUpperCase()}
                                </div>
                                <h3 className="text-2xl font-black text-[#0f3b5f] mb-2">{user?.name}</h3>
                                <span className="inline-block px-4 py-2 bg-[#d32f2f] text-white text-xs font-bold uppercase tracking-widest rounded-full">
                                    {user?.role?.replace('_', ' ')}
                                </span>
                            </div>

                            {/* Profile Details */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                                {/* Email */}
                                <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200">
                                    <Mail size={20} className="text-[#d32f2f] mt-1 flex-shrink-0" />
                                    <div>
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Email</p>
                                        <p className="text-sm font-semibold text-[#0f3b5f]">{user?.email}</p>
                                    </div>
                                </div>

                                {/* Phone */}
                                <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200">
                                    <Phone size={20} className="text-[#d32f2f] mt-1 flex-shrink-0" />
                                    <div>
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Phone</p>
                                        <p className="text-sm font-semibold text-[#0f3b5f]">{user?.phoneNumber || 'Not provided'}</p>
                                    </div>
                                </div>

                                {/* Address */}
                                <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200">
                                    <MapPin size={20} className="text-[#d32f2f] mt-1 flex-shrink-0" />
                                    <div>
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Address</p>
                                        <p className="text-sm font-semibold text-[#0f3b5f]">{user?.address || 'Not provided'}</p>
                                    </div>
                                </div>

                                {/* Member Since */}
                                <div className="flex items-start gap-4 p-4 bg-white rounded-lg border border-gray-200">
                                    <Calendar size={20} className="text-[#d32f2f] mt-1 flex-shrink-0" />
                                    <div>
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Member Since</p>
                                        <p className="text-sm font-semibold text-[#0f3b5f]">
                                            {new Date(user?.createdAt).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Role Badge Info */}
                            <div className="p-4 bg-white rounded-lg border border-gray-200">
                                <div className="flex items-center gap-3">
                                    <User size={20} className="text-[#d32f2f]" />
                                    <div>
                                        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Account Type</p>
                                        <p className="text-sm font-semibold text-[#0f3b5f] capitalize">
                                            {user?.role === 'super_admin' ? 'Super Administrator' :
                                             user?.role === 'admin' ? 'Administrator' :
                                             user?.role === 'doctor' ? 'Doctor' :
                                             user?.role === 'receptionist' ? 'Receptionist' :
                                             'Patient'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Footer Section in Modal */}
                        <Footer />
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProfileModal;
