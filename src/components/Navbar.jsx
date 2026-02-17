import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Menu, X, UserCircle } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">

                    {/* 1. Logo Section */}
                    <Link to="/">
                        <div className="flex items-center gap-2 cursor-pointer">
                            <div className="bg-blue-600 p-2 rounded-lg">
                                <Plus className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold text-blue-900 tracking-tight">
                                Well<span className="text-blue-600">Next</span>
                            </span>
                        </div>
                    </Link>

                    {/* 2. Desktop Menu */}
                    <div className="hidden md:flex space-x-8 items-center">
                        <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Home</Link>
                        <Link to="/doctors" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">All Doctors</Link>
                        <Link to="/about" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">About</Link>
                        <Link to="/contact" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Contact</Link>
                    </div>

                    {/* 3. Right Side Buttons */}
                    <div className="hidden md:flex items-center gap-4">
                        <button className="flex cursor-pointer items-center gap-2 text-gray-700 hover:bg-gray-100 px-4 py-2 rounded-full font-medium transition-all">
                            <Link to='/login' className='flex items-center gap-2'>
                                <UserCircle className="w-5 h-5" />
                                Login
                            </Link>
                        </button>

                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 outline-none">
                            {isOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 py-4 px-6 space-y-4 shadow-xl">
                    <Link to="/" className="block text-gray-800 font-medium" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/doctors" className="block text-gray-800 font-medium" onClick={() => setIsOpen(false)}>All Doctors</Link>
                    <Link to="/about" className="block text-gray-800 font-medium" onClick={() => setIsOpen(false)}>About</Link>
                    <button className="w-full text-center bg-blue-600 text-white py-3 rounded-xl font-semibold">
                        Sign Up
                    </button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;