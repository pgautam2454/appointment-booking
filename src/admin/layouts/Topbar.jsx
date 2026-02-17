import React from 'react';
import { Search, Bell, Settings } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const Topbar = () => {

    const location = useLocation();
    const path = location.pathname.split('/').filter(Boolean)

    const isIndexPage = path.length === 1;
    const lastPath = path[path.length - 1] || ''
    const pageTitle = lastPath
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (l) => l.toUpperCase());
    return (
        <div className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-40">

            {/* 1. Search Bar Section */}
            {isIndexPage ? (
                <div className="flex items-center bg-gray-100 px-3 py-2 rounded-lg w-full max-w-md focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                    <Search size={18} className="text-gray-500" />
                    <input
                        type="text"
                        placeholder="Search records..."
                        className="bg-transparent border-none outline-none ml-2 w-full text-sm text-gray-700"
                    />
                </div>
            ) : (
                <div className="flex items-center">
                    <h1 className="text-xl font-bold text-gray-800 tracking-tight">
                        {pageTitle}
                    </h1>
                </div>
            )
            }

            <div className="flex items-center gap-4">

                <div className="flex items-center gap-2 pr-4 border-r border-gray-200">
                    <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors relative">
                        <Bell size={20} />
                        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>
                    <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
                        <Settings size={20} />
                    </button>
                </div>

                {/* Profile Section */}
                <div className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-1 rounded-lg transition-all">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold text-gray-800 leading-none">Alex Johnson</p>
                        <p className="text-xs text-gray-500 mt-1">Administrator</p>
                    </div>
                    <img
                        src=""
                        alt="Profile"
                        className="w-10 h-10 rounded-full border border-gray-200"
                    />
                </div>
            </div>
        </div>
    );
};

export default Topbar;
