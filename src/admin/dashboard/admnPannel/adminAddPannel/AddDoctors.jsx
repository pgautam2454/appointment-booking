import React from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'

const AddDoctors = ({ onClose }) => {

    const { register, handleSubmit } = useForm()
    const formSubmit = (e) => {
        axios.post('http://localhost:8700/doctors', e).then((res) => {
            console.log(res)
        })
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md border border-gray-100 animate-in fade-in zoom-in duration-200">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Add New Doctor</h2>

                <form onSubmit={handleSubmit(formSubmit)} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-600">Doctor Name</label>
                        <input
                            required
                            name="patientName" {...register('doctorName')}
                            type="text"
                            placeholder="Enter Dr. name"
                            className="border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                            <select className='border rounded-lg p-2 border-gray-400 outline-none bg-gray-200' {...register('department')}>
                                <option hidden>Department</option>
                                <option>All Treatment</option>
                                <option>General Physician</option>
                                <option>Gynecologist</option>
                                <option>Dermatologist</option>
                                <option>Pediatricians</option>
                                <option>Neurologist</option>
                                <option>Gastroenterologist</option>
                            </select>
                        </div>

                        <div className="flex flex-col gap-1">
                            <select className='border rounded-lg p-2 border-gray-400 outline-none bg-gray-200' {...register('specialist')}>
                                <option hidden>Specialist</option>
                                <option>Routine check Up</option>
                                <option>Heart Specialist</option>
                                <option>Child Health</option>
                                <option>Skin Specialist</option>
                                <option>Bone Specialist</option>
                                <option>Internal Health</option>
                                <option>Brain Specialist</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex flex-col gap-1">
                        <label className="text-sm font-medium text-gray-600">Image</label>
                        <input
                            required
                            name="doctorName" {...register('img')}
                            type="file"
                            placeholder="image"
                            className="border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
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
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>

    )
}

export default AddDoctors

