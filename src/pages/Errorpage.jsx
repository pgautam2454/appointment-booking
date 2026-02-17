import React from 'react';
import { Link } from 'react-router-dom';

const Errorpage = () => {
    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-6">
            <div className="text-center max-w-lg">

                <div className="flex justify-center mb-8">
                    <div className="relative">
                        <h1 className="text-9xl font-black text-slate-100 select-none">404</h1>
                        <p className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-blue-600">
                            Oops!
                        </p>
                    </div>
                </div>

                <h2 className="text-3xl font-bold text-slate-800 mb-4">
                    We can't find that page
                </h2>

                <p className="text-slate-600 mb-10 leading-relaxed">
                    It looks like the link you followed might be broken, or the appointment page has been moved.
                    Don't worry—your health records are safe!
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={() => window.history.back()}
                        className="px-6 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                    >
                        Go Back
                    </button>

                    <Link
                        to="/"
                        className="px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md shadow-blue-200 transition-all"
                    >
                        Return to Home
                    </Link>
                </div>

            </div>
        </div>
    );
};

export default Errorpage;