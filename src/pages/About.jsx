import React from 'react';
import { ShieldCheck, CalendarCheck, Users } from 'lucide-react';
import { aboutStats } from '../assets/data';

const About = () => {

    const getIcon = (iconName) => {
        switch (iconName) {
            case 'ShieldCheck': return <ShieldCheck className="w-10 h-10" />;
            case 'CalendarCheck': return <CalendarCheck className="w-10 h-10" />;
            case 'Users': return <Users className="w-10 h-10" />;
            default: return <ShieldCheck className="w-10 h-10" />;
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">

            {/* Header & Main */}
            <div className="text-center mb-16">
                <h1 className="text-3xl font-bold text-gray-800 uppercase tracking-widest">About <span className="text-blue-600">Us</span></h1>
            </div>

            <div className="flex flex-col md:flex-row gap-12 items-center mb-24">
                <div className="w-full md:w-2/5">
                    <img
                        src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600"
                        alt="Medical Professionals"
                        className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
                    />
                </div>
                <div className="w-full md:w-3/5 space-y-6 text-gray-600 leading-relaxed">
                    <p>Welcome to <b>DocTime</b>, your trusted partner in managing your healthcare needs...</p>
                    <h3 className="text-xl font-bold text-gray-800">Our Vision</h3>
                    <p>Our vision at DocTime is to create a seamless healthcare experience for every user...</p>
                </div>
            </div>


            <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-800 mb-8 uppercase">Why <span className="text-blue-600">Choose Us</span></h2>

                <div className="grid grid-cols-1 md:grid-cols-3">
                    {aboutStats.map((item) => (
                        <div
                            key={item.id}
                            className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-600 hover:text-white transition-all duration-300 cursor-pointer group border-gray-100"
                        >
                            <div className="text-blue-600 group-hover:text-white">
                                {getIcon(item.icon)}
                            </div>
                            <b className="uppercase">{item.title}:</b>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;