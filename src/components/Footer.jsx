import React from 'react';
import { Mail, Phone, MapPin, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="mt-20 border-t border-gray-100 bg-white">
            <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

                    {/* 1. Brand Section */}
                    <div className="space-y-4">
                        <Link to="/">
                            <div className="flex items-center gap-2">
                                <div className="bg-blue-600 p-1.5 rounded-lg">
                                    <Plus className="h-5 w-5 text-white" />
                                </div>
                                <span className="text-xl font-bold text-blue-900">Doc<span className="text-blue-600">Time</span></span>
                            </div>
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
                            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                        </p>
                    </div>

                    {/* 2. Quick Links Section */}
                    <div>
                        <h3 className="text-blue-900 font-bold text-lg mb-6">COMPANY</h3>
                        <ul className="space-y-3 text-gray-600 font-medium">
                            <li><Link to="/" className="hover:text-blue-600 transition-colors">Home</Link></li>
                            <li><Link to="/about" className="hover:text-blue-600 transition-colors">About us</Link></li>
                            <li><Link to="/contact" className="hover:text-blue-600 transition-colors">Contact us</Link></li>
                            <li><Link to="#" className="hover:text-blue-600 transition-colors">Privacy policy</Link></li>
                        </ul>
                    </div>

                    {/* 3. Contact Details Section */}
                    <div>
                        <h3 className="text-blue-900 font-bold text-lg mb-6">GET IN TOUCH</h3>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-gray-600">
                                <Phone className="w-5 h-5 text-blue-600" />
                                <span>+1-212-456-7890</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-600">
                                <Mail className="w-5 h-5 text-blue-600" />
                                <span>doctor@gmail.com</span>
                            </li>
                            <li className="flex items-start gap-3 text-gray-600">
                                <MapPin className="w-5 h-5 text-blue-600 mt-1" />
                                <span className="text-sm">17th Cross, Richmond Road, Bangalore, India</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Copyright Section */}
                <div className="mt-16 pt-8 border-t border-gray-100 text-center text-sm text-gray-500 font-medium">
                    <p>Copyright © 2026 Panakaj Gautam - All Right Reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;