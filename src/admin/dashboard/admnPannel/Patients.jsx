import React, { useEffect, useState } from 'react'
import { Search, Plus } from 'lucide-react'
import AddPatient from './adminAddPannel/AddPatient'
import axios from 'axios'

const Patients = () => {
    const [isOpen, setIsOpen] = useState(false)
    const toggleModal = () => setIsOpen(!isOpen)

    const [patient, setPatient] = useState([])
    const [searchItem, setSearchItem] = useState('')

    const myapi = () => {
        axios.get('http://localhost:8700/patients').then((res) => {
            console.log(res.data)
            setPatient(res.data)
        })
    }
    useEffect(() => {
        myapi()
    }, [])

    //search filter logics
    const filteredPatients = patient.filter((item) => {
        const search = searchItem.toLowerCase();
        return (
            item.patientName?.toLowerCase().includes(search) || item.id?.toString().includes(search)
        )
    })

    return (
        <div>
            <div className="flex justify-between items-center w-full border-b border-gray-400">
                <div className="flex gap-2 mb-2">
                    <select className='border rounded-lg border-gray-400 outline-none'>
                        <option hidden>Date</option>
                        <option>jul-august</option>
                        <option>june-july</option>
                        <option>may-june</option>
                        <option>april-may</option>
                        <option>march-april</option>
                    </select>
                    <select className='border rounded-lg border-gray-400 outline-none'>
                        <option hidden>Treatment</option>
                        <option>All Treatment</option>
                        <option>General Physician</option>
                        <option>Gynecologist</option>
                        <option>Dermatologist</option>
                        <option>Pediatricians</option>
                        <option>Neurologist</option>
                        <option>Gastroenterologist</option>
                    </select>
                    <select className='border rounded-lg border-gray-400 outline-none'>
                        <option hidden>Status</option>
                        <option>All Status</option>
                        <option>Active</option>
                        <option>Inactive</option>
                        <option>New Patients</option>
                    </select>
                </div>
                <div className="flex gap-2 mb-2">
                    <span className="flex items-center bg-gray-200  rounded-lg px-2 py-2 max-w-md focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                        <Search size={15} className="text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search name, id..."
                            className="bg-transparent border-none outline-none ml-1 w-full text-sm text-gray-700"
                            value={searchItem}
                            onChange={(e) => { setSearchItem(e.target.value) }}
                        />
                    </span>
                    <span className='flex gap-1 cursor-pointer text-white px-3 text-xs bg-blue-900 rounded-lg items-center justify-center'
                        onClick={toggleModal}
                    >
                        <Plus size={20} /> Add Patients
                    </span>
                    {isOpen && <AddPatient onClose={toggleModal} />}
                </div>
            </div>

            {/* table all data */}
            <div className="mb-4 overflow-hidden rounded-lg border border-gray-200 shadow-sm mt-2">
                <table className="min-w-full divide-y divide-gray-200 bg-white text-left text-sm">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-3 font-semibold text-gray-700">Name</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">ID</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Age</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Admin date</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Treatment</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Doctor Assigned</th>
                            <th className="px-4 py-3 font-semibold text-gray-700 text-center">Room</th>
                            <th className="px-4 py-3 font-semibold text-gray-700 text-center">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {filteredPatients.length > 0 ? (
                            filteredPatients.map((item, index) => (
                                <tr className="hover:bg-gray-50 transition-colors" key={index}>
                                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.patientName}</td>
                                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.id}</td>
                                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.age}</td>
                                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.date}</td>
                                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.treatment}</td>
                                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.doctorAssign}</td>
                                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.roomNo}</td>
                                    <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                                        <span className='bg-blue-950 text-white p-1 rounded-lg'>Active</span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="8" className="px-4 py-10 text-center text-gray-500">
                                    No patients found matching {searchItem}
                                </td>
                            </tr>
                        )}

                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Patients
