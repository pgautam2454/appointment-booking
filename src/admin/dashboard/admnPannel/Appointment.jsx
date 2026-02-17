import { Calendar, Search, Plus } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import AddAppointment from './adminAddPannel/AddAppointment';
import axios from 'axios';

const Appointment = () => {
    const [isOpen, setIsOpen] = useState(false)
    const toggleModal = () => setIsOpen(!isOpen)

    const [searchItem, setSearchItem] = useState('')

    //api call 
    const [data, setData] = useState([])
    const myapi = () => {
        axios.get('http://localhost:8700/appointments').then((res) => {
            console.log(res.data)
            setData(res.data)
        })
    }
    useEffect(() => {
        myapi()
    }, [])

    //search filter logics
    const filteredAppointment = data.filter((item) => {
        const search = searchItem.toLowerCase();
        return (
            item.patientName?.toLowerCase().includes(search) || item.id?.toString().includes(search)
        )
    })

    return (
        <div>
            <div className="flex justify-between items-center w-full border-b border-gray-400">
                <div className="flex gap-2 mb-2">
                    <span className='text-sm bg-gray-400 rounded-lg px-2'>All(128)</span>
                    <span className='text-sm bg-gray-400 rounded-lg px-2'>Confirmed(98)</span>
                    <span className='text-sm bg-gray-400 rounded-lg px-2'>Pending(19)</span>
                    <span className='text-sm bg-gray-400 rounded-lg px-2'>Cancelled(12)</span>
                </div>
                <div className="flex gap-2 mb-2">
                    <span className="flex items-center bg-gray-200  rounded-lg px-2 py-2 max-w-md focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                        <Search size={15} className="text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search records..."
                            className="bg-transparent border-none outline-none ml-1 w-full text-sm text-gray-700"
                            value={searchItem}
                            onChange={(e) => { setSearchItem(e.target.value) }}
                        />
                    </span>
                    <span className='flex gap-1 cursor-pointer text-white px-3 text-xs bg-blue-900 rounded-lg items-center justify-center'
                        onClick={toggleModal}>
                        <Plus size={20} /> Add Appointment
                    </span>
                    {isOpen && <AddAppointment onClose={toggleModal} />}
                </div>
            </div>

            {/* table all data */}
            <div className="mb-4 overflow-hidden rounded-lg border border-gray-200 shadow-sm mt-2">
                <table className="min-w-full divide-y divide-gray-200 bg-white text-left text-sm">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-3 font-semibold text-gray-700">ID</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Name</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Date</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Time</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Doctor</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Treatment</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Status</th>
                            <th className="px-4 py-3 font-semibold text-gray-700 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {
                            filteredAppointment.length > 0 ? (
                                filteredAppointment.map((item, index) => (
                                    <tr className="hover:bg-gray-50 transition-colors" key={index}>
                                        <td className="whitespace-nowrap px-4 py-4 font-medium text-gray-900">{item.id}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.patientName}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.date}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.time}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.doctor}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.treatment}</td>
                                        <td className="whitespace-nowrap px-4 py-4">
                                            <span className="rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">
                                                Pending
                                            </span>
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-4 text-center gap-1.5">
                                            <button className="text-blue-600 hover:underline font-medium">Reschedule</button>
                                            <span className='cursor-pointer'> Cancel</span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="px-4 py-10 text-center text-gray-500">
                                        No patients found matching {searchItem}
                                    </td>
                                </tr>
                            )

                        }

                    </tbody>
                </table>
            </div>

        </div>
    )
}

export default Appointment
