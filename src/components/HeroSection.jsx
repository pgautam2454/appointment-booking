import React from 'react';

const HeroSection = () => {
    return (
        <div className="relative bg-gradient-to-r from-blue-50 to-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">

                    <div className="flex-1 text-center md:text-left z-10">
                        <h1 className="text-4xl md:text-6xl font-extrabold text-blue-900 leading-tight">
                            Your Health Is Our <br />
                            <span className="text-blue-600">Top Priority.</span>
                        </h1>
                        <p className="mt-6 text-lg text-gray-600 max-w-lg">
                            Find the best doctors, clinics, and hospitals in your city.
                            Book appointments instantly without any hassle.
                        </p>


                        <div className="mt-10 bg-white p-2 rounded-2xl shadow-xl flex flex-col md:flex-row gap-2 border border-blue-100">
                            <div className="flex-1 flex items-center px-4 py-2 border-b md:border-b-0 md:border-r border-gray-100">
                                <svg className="h-5 w-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Search doctors, specialities..."
                                    className="w-full focus:outline-none text-gray-700"
                                />
                            </div>
                            <div className="flex-1 flex items-center px-4 py-2">
                                <svg className="h-5 w-5 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <input
                                    type="text"
                                    placeholder="Your Location"
                                    className="w-full focus:outline-none text-gray-700"
                                />
                            </div>
                            <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-200">
                                Search
                            </button>
                        </div>


                        <div className="mt-10 flex gap-8 justify-center md:justify-start">
                            <div>
                                <p className="text-2xl font-bold text-blue-900">500+</p>
                                <p className="text-sm text-gray-500">Expert Doctors</p>
                            </div>
                            <div className="border-l border-gray-200 h-10"></div>
                            <div>
                                <p className="text-2xl font-bold text-blue-900">10k+</p>
                                <p className="text-sm text-gray-500">Happy Patients</p>
                            </div>
                        </div>
                    </div>


                    <div className="flex-1 relative">
                        <div className="relative z-10 w-full max-w-md mx-auto">

                            <img
                                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=1000"
                                alt="Doctor"
                                className="rounded-3xl shadow-2xl border-4 border-white"
                            />

                            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-lg flex items-center gap-3 animate-bounce">
                                <div className="bg-green-100 p-2 rounded-full">
                                    <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500">Regular Checkup</p>
                                    <p className="text-sm font-bold text-gray-800">Confirmed!</p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-200 rounded-full filter blur-3xl opacity-30 -z-0"></div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default HeroSection;