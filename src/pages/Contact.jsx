import React from 'react';
import { contactDetails } from '../assets/data';

const Contact = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 py-12">


            <div className="text-center text-2xl pt-10 text-gray-500">
                <p>CONTACT <span className="text-gray-700 font-semibold">US</span></p>
            </div>

            <div className="my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm">


                <img
                    className="w-full md:max-w-[360px] rounded-2xl shadow-lg object-cover"
                    src="https://images.unsplash.com/photo-1516387933999-ed3315fb1ad5?w=600"
                    alt="Contact Us"
                />


                <div className="flex flex-col justify-center items-start gap-6">
                    {contactDetails.map((item) => (
                        <div key={item.id} className="space-y-2">
                            <p className="font-semibold text-lg text-gray-600">{item.title}</p>
                            <p className="text-gray-500 leading-relaxed">
                                {item.info1} <br />
                                {item.info2}
                            </p>


                            {item.type === 'career' && (
                                <button className="border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500 rounded-sm mt-2">
                                    Explore Jobs
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Contact;