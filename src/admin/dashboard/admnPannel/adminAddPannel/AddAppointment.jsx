import React from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'

const AddAppointment = ({ onClose }) => {

    const { register, handleSubmit } = useForm()
    const formSubmit = (e) => {
        axios.post('http://localhost:8700/appointments', e).then((res) => {
            console.log(res)
        })
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-100 animate-in fade-in zoom-in duration-200">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Add New Appointment</h2>

                <form onSubmit={handleSubmit(formSubmit)} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-600">Patient Name</label>
                        <input
                            required
                            name="patientName" {...register('patientName')}
                            type="text"
                            placeholder="Enter name"
                            className="border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">

                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-600">Date</label>
                            <input
                                required
                                name="date" {...register('date')}
                                type="date"
                                className="border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-gray-600">Time</label>
                            <input
                                required
                                name="time" {...register('time')}
                                type="time"
                                className="border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-600">Doctor Name</label>
                        <input
                            required
                            name="doctorName" {...register('doctor')}
                            type="text"
                            placeholder="Dr. Name"
                            className="border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-600">Treatment</label>
                        <textarea
                            required
                            name="treatment"  {...register('treatment')}
                            placeholder="Reason for visit"
                            className="border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none h-24 resize-none"
                        />
                    </div>

                    <div className="flex justify-end gap-3 mt-6">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-5 py-2.5 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all shadow-md active:scale-95"
                        >
                            Save Appointment
                        </button>
                    </div>
                </form>
            </div>
        </div>

    )
}

export default AddAppointment
