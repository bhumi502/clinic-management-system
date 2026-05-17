import React from 'react';
import { MapPin, Phone, Mail, Clock, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#0f3b5f] text-white mt-auto">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                                <Heart className="text-[#d32f2f]" size={20} />
                            </div>
                            <div>
                                <h3 className="text-xl font-black tracking-tight">Modern Care</h3>
                                <p className="text-xs font-bold text-[#d32f2f] uppercase tracking-widest">Family Medicine</p>
                            </div>
                        </div>
                        <p className="text-sm text-white/70 leading-relaxed mb-4">
                            Providing compassionate healthcare with cutting-edge technology and personalized care for families across the community.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-sm font-black uppercase tracking-widest mb-4 text-white">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-white/70">
                            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Our Services</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Find a Doctor</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Patient Portal</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-sm font-black uppercase tracking-widest mb-4 text-white">Contact Info</h4>
                        <div className="space-y-3 text-sm text-white/70">
                            <div className="flex items-start gap-3">
                                <MapPin size={16} className="text-[#d32f2f] mt-0.5 flex-shrink-0" />
                                <span>123 Healthcare Ave<br />Medical District, MD 12345</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone size={16} className="text-[#d32f2f] flex-shrink-0" />
                                <span>(555) 123-4567</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Mail size={16} className="text-[#d32f2f] flex-shrink-0" />
                                <span>info@moderncare.com</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Clock size={16} className="text-[#d32f2f] flex-shrink-0" />
                                <span>Mon-Fri: 8AM-8PM<br />Sat-Sun: 9AM-5PM</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-white/50"></p>
                    <div className="flex items-center gap-6 text-xs text-white/50">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Accessibility</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;