import React, { useState } from 'react'
import { Plus, ChevronLeft, ChevronRight, LogOut } from 'lucide-react'
import { sidebar } from '../../assets/data'
import { Link, useLocation } from 'react-router-dom'

const Sidebar = () => {
    const [isExpanded, setIsExpanded] = useState(true);
    const location = useLocation();

    return (

        <div className={`
            bg-gray-400/20 h-screen flex flex-col transition-all duration-300  border-r border-gray-300 sticky top-0 z-50
            ${isExpanded ? 'w-64' : 'w-20'}
        `}>

            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="absolute -right-3 top-12 bg-blue-600 text-white rounded-full p-1 shadow-lg hover:bg-blue-700 transition-colors z-50"
            >
                {isExpanded ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
            </button>


            <div className="flex items-center gap-2 cursor-pointer p-4 overflow-hidden shrink-0">
                <div className="bg-blue-600 p-2 rounded-lg shrink-0">
                    <Plus className="h-6 w-6 text-white" />
                </div>
                {isExpanded && (
                    <span className="text-2xl font-bold text-blue-900 tracking-tight whitespace-nowrap">
                        Well<span className="text-blue-600">Next</span>
                    </span>
                )}
            </div>

            <hr className="mx-4 border-gray-300" />

            <div className="mt-4 p-2 flex-1 overflow-y-auto custom-scrollbar">
                <ul className='list-none space-y-2'>
                    {sidebar.map((item, index) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.url;

                        return (
                            <Link key={index} to={item.url} className="group relative block">
                                <li className={`
                                    flex items-center p-3 transition-all duration-300 cursor-pointer
                                    ${isExpanded ? 'gap-x-4 rounded-full' : 'justify-center rounded-xl'}
                                    ${isActive
                                        ? 'bg-blue-400 text-white'
                                        : 'text-gray-600 hover:bg-gray-700/10'}
                                `}>
                                    <Icon size={24} className="shrink-0" />
                                    {isExpanded ? (
                                        <span className="text-lg whitespace-nowrap">{item.name}</span>
                                    ) : (
                                        <span className="absolute left-16 scale-0 group-hover:scale-100 transition-all bg-gray-800 text-white text-xs p-2 rounded-md z-50">
                                            {item.name}
                                        </span>

                                    )}
                                </li>
                            </Link>
                        )
                    })}
                </ul>
            </div>

        </div>
    )
}

export default Sidebar