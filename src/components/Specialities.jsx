import React from 'react';

const Specialities = [
    { name: 'Physician', image: 'https://cdn-icons-png.flaticon.com/512/2785/2785501.png' },
    { name: 'Gynecologist', image: 'https://cdn-icons-png.flaticon.com/512/4112/4112006.png' },
    { name: 'Dermatologist', image: 'https://cdn-icons-png.flaticon.com/512/2818/2818366.png' },
    { name: 'Pediatricians', image: 'https://cdn-icons-png.flaticon.com/512/2393/2393356.png' },
    { name: 'Neurologist', image: 'https://cdn-icons-png.flaticon.com/512/2271/2271297.png' },
    { name: 'Gastroenterologist', image: 'https://cdn-icons-png.flaticon.com/512/3209/3209095.png' }
];

const SpecialityMenu = () => {
    return (
        <div id="speciality" className="flex flex-col items-center gap-4 py-16 text-gray-800">
            <h1 className="text-3xl font-bold text-blue-900">Find by Speciality</h1>
            <p className="sm:w-1/3 text-center text-sm text-gray-500">
                Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free.
            </p>

            <div className="flex sm:justify-center gap-6 pt-10 w-full overflow-scroll px-6 scrollbar-hide">
                {Specialities.map((item, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center text-xs cursor-pointer flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500"
                    >
                        <div className="w-20 h-20 sm:w-24 sm:h-24 bg-blue-50 rounded-full flex items-center justify-center mb-2 hover:bg-blue-100 shadow-sm border border-blue-50">
                            <img src={item.image} alt={item.name} className="w-12 sm:w-14" />
                        </div>
                        <p className="font-medium text-gray-700">{item.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SpecialityMenu;