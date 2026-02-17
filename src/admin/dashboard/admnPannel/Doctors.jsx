import React, { useState, useEffect } from 'react'
import { FilePenLine, Search, Plus, Trash } from 'lucide-react'
import axios from 'axios';
import AddDoctors from './adminAddPannel/AddDoctors';


const Doctors = () => {

    const [isOpen, setIsOpen] = useState(false)
    const toggleModal = () => setIsOpen(!isOpen)

    const [searchItem, setSearchItem] = useState('')

    //api call 
    const [data, setData] = useState([])
    const myapi = () => {
        axios.get('http://localhost:8700/doctors').then((res) => {
            console.log(res.data)
            setData(res.data)
        })
    }
    useEffect(() => {
        myapi()
    }, [])

    //search filter logics
    const filteredDoctors = data.filter((item) => {
        const search = searchItem.toLowerCase();
        return (
            item.doctorName?.toLowerCase().includes(search) || item.id?.toString().includes(search)
        )
    })

    return (
        <div className=' p-2 rounded-lg'>
            <div className="flex justify-between items-center w-full border-b border-gray-400">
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

                    <select className='border rounded-lg border-gray-400 outline-none bg-gray-200'>
                        <option hidden>Status</option>
                        <option>All Status</option>
                        <option>Available</option>
                        <option>Unavailable</option>
                    </select>
                </div>
                <div className=" mb-2">
                    <span className='flex gap-1 text-white p-2 text-xs bg-blue-900 rounded-lg items-center justify-center' onClick={toggleModal}>
                        <Plus size={20} /> Add Doctors
                    </span>
                </div>
                {isOpen && <AddDoctors onClose={toggleModal} />}
            </div>
            {/* table all data */}
            <div className="mb-4 overflow-hidden rounded-lg border border-gray-200 shadow-sm mt-2">
                <table className="min-w-full divide-y divide-gray-200 bg-white text-left text-sm">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-3 font-semibold text-gray-700">Image</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Name</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">ID</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Department</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Specialist</th>
                            <th className="px-4 py-3 font-semibold text-gray-700 text-center">Availability Status</th>
                            <th className="px-4 py-3 font-semibold text-gray-700 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {
                            filteredDoctors.length > 0 ? (
                                filteredDoctors.map((item, index) => (
                                    <tr className="hover:bg-gray-50 transition-colors" key={index}>
                                        <td className='whitespace-nowrap px-4 py-4 '>
                                            <img src={item.img} className='w-10 h-10 object-center rounded-full' />
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-4 font-medium text-gray-900 ">{item.doctorName}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.id}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.department}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.specialist}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                                            <span className='px-3 py-1 rounded-full text-xs font-medium border-2 border-blue-700 bg-blue-300 text-white'>Available</span>
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                                            <span className='flex gap-2 '>
                                                <FilePenLine size={20} className='hover:text-blue-500' />
                                                <Trash size={20} className='hover:text-red-500' />
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="px-4 py-10 text-center text-gray-500">
                                        No doctor found!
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

export default Doctors
