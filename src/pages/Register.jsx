import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';

const Register = () => {

    const { register, handleSubmit, formState: { errors } } = useForm();

    const formSubmit = (d) => {
        console.log('Register patient:', { d })
    }

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-slate-100">

                {/* Header */}
                <div className="text-center">
                    <h2 className="text-3xl font-extrabold text-slate-900">Registration</h2>
                    <p className="mt-2 text-sm text-slate-600">
                        Join our portal to book appointments.
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit(formSubmit)}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* First Name */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700">First Name</label>
                            <input
                                name="firstName"
                                type="text"
                                className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                placeholder="John"
                                {...register('fname', { required: true })}
                            />
                            {errors.fname && <p className='text-red-600'>first name required <sup>*</sup></p>}
                        </div>

                        {/* Last Name */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700">Last Name</label>
                            <input
                                name="lastName"
                                type="text"
                                className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Doe"
                                {...register('lname', { required: true })}
                            />
                            {errors.lname && <p className='text-red-600'>last name required <sup>*</sup></p>}
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700">Email Address</label>
                            <input
                                name="email"
                                type="email"
                                className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                placeholder="john.doe@example.com"
                                {...register('email', { required: true, pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ })}
                            />
                            {errors.email && <p className='text-red-600'>email required <sup>*</sup></p>}
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700">Phone Number</label>
                            <input
                                name="phone"
                                type="tel"
                                className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                placeholder="+91 9978XXXXXX"
                                {...register('mobile', { required: true })}
                            />
                            {errors.mobile && <p className='text-red-600'>mobile no. required <sup></sup></p>}
                        </div>

                        {/* Date of Birth */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700">Date of Birth</label>
                            <input
                                name="dob"
                                type="date"
                                className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                {...register('dob')}
                            />
                        </div>

                        {/* Gender Selection */}
                        <div>
                            <label className="block text-sm font-semibold text-slate-700">Gender</label>
                            <select
                                name="gender"
                                className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                {...register('gender')}
                            >
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                    </div>


                    <div>
                        <label className="block text-sm font-semibold text-slate-700">Insurance Provider (Optional)</label>
                        <input
                            name="insuranceProvider"
                            type="text"
                            className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                            placeholder="e.g. BlueCross BlueShield"
                            {...register('Insurance')}
                        />
                    </div>

                    {/* password create */}
                    <div>
                        <label className="block text-sm font-semibold text-slate-700">Create Password</label>
                        <input
                            name="password"
                            type="password"
                            className="mt-1 block w-full px-4 py-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                            placeholder="create password"
                            {...register('pass', { required: true, minLength: 8, pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/ })}
                        />
                        {errors.pass?.type === 'required' && <p className='text-red-600'>password is required</p>}
                        {errors.pass?.type === 'minLength' && <p className='text-red-500'>minimum length 8 is required</p>}
                        {errors.pass?.type === 'pattern' && <p className='text-red-500'>starting with atleat 1 digi, letter, spcl.</p>}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col space-y-4">
                        <button
                            type="submit"
                            className="w-full py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                        >
                            Create Patient Account
                        </button>
                        <p className="text-center text-sm text-slate-600">
                            Already have an account? <Link to="/login" className="text-blue-600 font-semibold hover:underline">Log in here</Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;