import React, { useState, useEffect } from 'react';
import { X, Save, User, Phone, MapPin, Calendar, Heart, Activity } from 'lucide-react';
import { updateProfile } from '../services/api';

const EditProfileModal = ({ isOpen, onClose, userInfo, onUpdate }) => {
    const [formData, setFormData] = useState({
        name: '',
        phoneNumber: '',
        address: '',
        dateOfBirth: '',
        allergies: '',
        bloodType: '',
        chronicDiseases: '',
        pastIllnesses: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (userInfo && isOpen) {
            setFormData({
                name: userInfo.name || '',
                phoneNumber: userInfo.phoneNumber || '',
                address: userInfo.address || '',
                dateOfBirth: userInfo.dateOfBirth ? new Date(userInfo.dateOfBirth).toISOString().split('T')[0] : '',
                allergies: userInfo.allergies || '',
                bloodType: userInfo.bloodType || '',
                chronicDiseases: userInfo.chronicDiseases || '',
                pastIllnesses: userInfo.pastIllnesses || ''
            });
            setError(null);
        }
    }, [userInfo, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const { data } = await updateProfile(formData);
            // update local storage
            localStorage.setItem('userInfo', JSON.stringify(data));
            onUpdate(data);
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-[#0f3b5f]/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-[40px] w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-200">
                <div className="p-8 border-b border-gray-50 flex justify-between items-center sticky top-0 bg-white/80 backdrop-blur-md z-10 rounded-t-[40px]">
                    <div>
                        <h2 className="text-2xl font-black text-[#0f3b5f] tracking-tight uppercase">Edit Profile</h2>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[2px] mt-1">Update your personal and medical details</p>
                    </div>
                    <button onClick={onClose} className="p-2 text-gray-300 hover:text-[#d32f2f] transition-all bg-gray-50 rounded-xl">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-8">
                    {error && (
                        <div className="p-4 bg-red-50 text-[#d32f2f] rounded-2xl text-[11px] font-bold uppercase tracking-widest border border-red-100">
                            {error}
                        </div>
                    )}

                    <div className="space-y-6">
                        <h3 className="text-[11px] font-black uppercase tracking-[3px] text-gray-400 border-b border-gray-50 pb-2">Personal Information</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">
                                    <User size={12} className="text-[#0f3b5f]" /> Full Name
                                </label>
                                <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" />
                            </div>
                            <div>
                                <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">
                                    <Phone size={12} className="text-[#0f3b5f]" /> Phone Number
                                </label>
                                <input type="text" name="phoneNumber" value={formData.phoneNumber} onChange={handleChange} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">
                                    <MapPin size={12} className="text-[#0f3b5f]" /> Address
                                </label>
                                <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" />
                            </div>
                            <div>
                                <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">
                                    <Calendar size={12} className="text-[#0f3b5f]" /> Date of Birth
                                </label>
                                <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" />
                            </div>
                        </div>

                        <h3 className="text-[11px] font-black uppercase tracking-[3px] text-gray-400 border-b border-gray-50 pb-2 mt-8">Medical Information</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">
                                    <Activity size={12} className="text-[#d32f2f]" /> Blood Type
                                </label>
                                <select name="bloodType" value={formData.bloodType} onChange={handleChange} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all">
                                    <option value="">Select Blood Type</option>
                                    <option value="A+">A+</option>
                                    <option value="A-">A-</option>
                                    <option value="B+">B+</option>
                                    <option value="B-">B-</option>
                                    <option value="AB+">AB+</option>
                                    <option value="AB-">AB-</option>
                                    <option value="O+">O+</option>
                                    <option value="O-">O-</option>
                                </select>
                            </div>
                            <div>
                                <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">
                                    <Heart size={12} className="text-[#d32f2f]" /> Allergies
                                </label>
                                <input type="text" name="allergies" placeholder="e.g. Nuts, Penicillin" value={formData.allergies} onChange={handleChange} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">
                                    <Heart size={12} className="text-[#d32f2f]" /> Chronic Diseases
                                </label>
                                <input type="text" name="chronicDiseases" placeholder="e.g. Asthma, Diabetes" value={formData.chronicDiseases} onChange={handleChange} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">
                                    <Heart size={12} className="text-[#d32f2f]" /> Past Illnesses
                                </label>
                                <input type="text" name="pastIllnesses" placeholder="e.g. Coronavirus, Chickenpox" value={formData.pastIllnesses} onChange={handleChange} className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-3 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-blue-100 transition-all" />
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end pt-6 border-t border-gray-50">
                        <button type="button" onClick={onClose} className="px-8 py-3 text-gray-400 font-black text-[10px] uppercase tracking-widest hover:text-gray-600 mr-4">
                            Cancel
                        </button>
                        <button type="submit" disabled={loading} className="flex items-center gap-2 px-8 py-3 bg-[#0f3b5f] text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#0a2944] transition-all shadow-lg shadow-blue-100 disabled:opacity-50">
                            {loading ? 'Saving...' : <><Save size={16} /> Save Changes</>}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditProfileModal;
