import React, { useState } from 'react';
import { doctors } from '../assets/data';
import { X, CheckCircle, Clock, MapPin } from 'lucide-react';

const AllDoctors = () => {
    const [filter, setFilter] = useState('All');
    const [selectedDoc, setSelectedDoc] = useState(null);
    const specialities = ['All', 'General Physician', 'Gynecologist', 'Dermatologist', 'Pediatricians', 'Neurologist', 'Gastroenterologist'];


    const filteredDoctors = filter === 'All'
        ? doctors
        : doctors.filter(doc => doc.specialization === filter);

    return (
        <div className="max-w-7xl mx-auto p-6">
            <h1 className="text-2xl font-semibold text-gray-800 mb-6">Browse Doctors by Speciality</h1>
            <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-64 flex flex-col gap-3">
                    {specialities.map((item, index) => (
                        <p
                            key={index}
                            onClick={() => setFilter(item)}
                            className={`pl-4 py-2 border border-gray-300 rounded-lg cursor-pointer transition-all ${filter === item ? "bg-blue-100 border-blue-400 text-blue-800 font-semibold" : "hover:bg-gray-50"}`}
                        >
                            {item}
                        </p>
                    ))}
                </div>


                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDoctors.map((doc) => (
                        <div
                            key={doc.id}
                            onClick={() => setSelectedDoc(doc)}
                            className="border border-blue-100 rounded-xl overflow-hidden hover:shadow-lg transition-all cursor-pointer group bg-white"
                        >
                            <img src={doc.image} alt={doc.name} className="w-full h-48 object-cover bg-blue-50" />
                            <div className="p-4">
                                <div className="flex items-center gap-2 text-green-500 text-xs mb-1">
                                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Available
                                </div>
                                <h3 className="font-bold text-gray-900 group-hover:text-blue-600">{doc.name}</h3>
                                <p className="text-gray-500 text-sm">{doc.specialization}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>


            {selectedDoc && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
                    <div className="bg-white w-full max-w-2xl rounded-3xl overflow-hidden relative animate-in fade-in zoom-in duration-300">

                        <button
                            onClick={() => setSelectedDoc(null)}
                            className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full hover:bg-red-100 hover:text-red-600 transition-all"
                        >
                            <X size={20} />
                        </button>

                        <div className="flex flex-col md:flex-row">
                            <img src={selectedDoc.image} className="w-full md:w-64 h-64 md:h-auto object-cover bg-blue-600" alt="" />

                            <div className="p-8 flex-1">
                                <div className="flex items-center gap-2 text-2xl font-bold text-gray-800">
                                    <h2>{selectedDoc.name}</h2>
                                    <CheckCircle className="text-blue-500 w-5 h-5" />
                                </div>
                                <p className="text-gray-600 mt-1">{selectedDoc.degree} - {selectedDoc.specialization}</p>
                                <span className="inline-block mt-2 px-3 py-1 border border-blue-200 text-xs rounded-full text-blue-600">
                                    {selectedDoc.experience} Exp
                                </span>

                                <div className="mt-6">
                                    <h4 className="font-bold text-gray-800 flex items-center gap-2">
                                        About <Clock size={16} className="text-blue-500" />
                                    </h4>
                                    <p className="text-sm text-gray-500 mt-2 leading-relaxed">{selectedDoc.about}</p>
                                </div>

                                <div className="mt-6 flex items-center justify-between border-t pt-4">
                                    <div>
                                        <p className="text-xs text-gray-400">Appointment Fee</p>
                                        <p className="text-xl font-bold text-gray-900">${selectedDoc.fees}</p>
                                    </div>
                                    <button className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 shadow-lg transition-all">
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AllDoctors;