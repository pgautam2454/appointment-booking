import React from 'react';
import { useNavigate } from 'react-router-dom';
import { doctors } from '../assets/data';

const TopDoctors = () => {
    const navigate = useNavigate();

    const displayDoctors = doctors.slice(0, 8);

    return (
        <div className="flex flex-col items-center gap-6 py-16 px-4 md:px-10">
            <h1 className="text-3xl font-bold text-blue-900 text-center">Top Doctors to Book</h1>
            <p className="sm:w-1/3 text-center text-sm text-gray-500">
                Simply browse through our extensive list of trusted doctors and book your slot.
            </p>

            {/* Doctors Grid */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pt-5">
                {displayDoctors.map((doc, index) => (
                    <div
                        key={index}
                        onClick={() => { (navigate(`/appointment/${doc.id}`)); window.scrollTo(0, 0) }}
                        className="border border-blue-100 rounded-2xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500 shadow-sm hover:shadow-xl group bg-white"
                    >
                        {/* Doctor Image */}
                        <div className="bg-blue-50 group-hover:bg-blue-600 transition-colors duration-500 overflow-hidden">
                            <img
                                src={doc.image}
                                alt={doc.name}
                                className="w-full h-64 object-cover object-top hover:scale-105 transition-all duration-500"
                            />
                        </div>

                        {/* Doctor Info */}
                        <div className="p-5">
                            <div className="flex items-center gap-2 text-sm text-center text-green-500 mb-2 font-medium">
                                <p className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></p>
                                <p>Available</p>
                            </div>
                            <p className="text-gray-900 text-lg font-bold group-hover:text-blue-600 transition-colors">
                                {doc.name}
                            </p>
                            <p className="text-gray-500 text-sm font-medium">{doc.specialization}</p>

                            <div className="mt-3 flex justify-between items-center border-t pt-3 border-gray-50">
                                <p className="text-blue-600 font-bold">${doc.fees}</p>
                                <p className="text-xs text-gray-400">{doc.experience} Experience</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* View All Button */}
            <button
                onClick={() => { navigate('/doctors'); window.scrollTo(0, 0) }}
                className="mt-12 bg-blue-100 text-blue-800 px-12 py-3 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition-all shadow-md active:scale-95"
            >
                View More Doctors
            </button>
        </div>
    );
};

export default TopDoctors;