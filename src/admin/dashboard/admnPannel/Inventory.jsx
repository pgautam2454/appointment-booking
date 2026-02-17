import React, { useState, useEffect } from 'react'
import { Search, Plus, Square, Eye, FilePenLine } from 'lucide-react'
import axios from 'axios'
import AddInventory from './adminAddPannel/AddInventory'

const Inventory = () => {

    const [isOpen, setIsOpen] = useState(false)
    const toggleModal = () => setIsOpen(!isOpen)

    const [searchItem, setSearchItem] = useState('')

    //api call 
    const [data, setData] = useState([])
    const myapi = () => {
        axios.get('http://localhost:8700/inventory').then((res) => {
            console.log(res.data)
            setData(res.data)
        })
    }
    useEffect(() => {
        myapi()
    }, [])

    //search filter logics
    const filteredInventory = data.filter((item) => {
        const search = searchItem.toLowerCase();
        return (
            item.itemName?.toLowerCase().includes(search) || item.id?.toString().includes(search)
        )
    })
    return (
        <div>
            <div className="flex justify-between items-center w-full border-b border-gray-400">
                <div className="flex gap-2 mb-2">
                    <select className='border rounded-lg border-gray-400 outline-none'>
                        <option hidden>Category</option>
                        <option>All Category</option>
                        <option>PPE</option>
                        <option>Sanitizer</option>
                        <option>Medical Equipment</option>
                        <option>First-Aid</option>
                    </select>
                </div>
                <div className="flex gap-2 mb-2">
                    <span className="flex items-center bg-gray-200  rounded-lg px-2 py-2 max-w-md focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                        <Search size={15} className="text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search items.."
                            className="bg-transparent border-none outline-none ml-1 w-full text-sm text-gray-700"
                            value={searchItem}
                            onChange={(e) => { setSearchItem(e.target.value) }}
                        />
                    </span>
                    <span className='flex gap-1 cursor-pointer text-white px-3 text-xs bg-blue-900 rounded-lg items-center justify-center' onClick={toggleModal}>
                        <Plus size={20} /> Add Items
                    </span>
                    {isOpen && <AddInventory onClose={toggleModal} />}
                </div>
            </div>
            {/* table all data */}
            <div className="mb-4 overflow-hidden rounded-lg border border-gray-200 shadow-sm mt-2">
                <table className="min-w-full divide-y divide-gray-200 bg-white text-left text-sm">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-3 font-semibold text-gray-700">ID</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Image</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Item</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Category</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Availability</th>
                            <th className="px-4 py-3 font-semibold text-gray-700">Qty in Stock</th>
                            <th className="px-4 py-3 font-semibold text-gray-700 text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {
                            filteredInventory.length > 0 ? (
                                filteredInventory.map((item, index) => (
                                    <tr className="hover:bg-gray-50 transition-colors" key={index}>
                                        <td className="whitespace-nowrap px-4 py-4 font-medium text-gray-900 ">{item.id}</td>
                                        <td className='whitespace-nowrap px-4 py-4 '>
                                            <img src={item.img} className='w-10 h-10 object-center rounded-lg' />
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-4 font-medium text-gray-900 ">{item.itemName}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.category}</td>
                                        <td className="whitespace-nowrap px-4 py-4 text-gray-600  text-xs flex">
                                            {item.qty < 50 ? (
                                                <span className='bg-red-200 p-1 rounded-lg flex gap-1 items-center justify-center'><Square size={10} className='bg-red-900' /> Low</span>
                                            ) : (
                                                <span className='bg-blue-200 p-1 rounded-lg flex gap-1 items-center justify-center'><Square size={10} className='bg-blue-900' /> Available</span>
                                            )
                                            }
                                        </td>
                                        <td className="whitespace-nowrap px-4 py-4 text-gray-600">{item.qty}</td>

                                        <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                                            <span className='flex gap-2 '>
                                                <FilePenLine size={20} className='hover:text-blue-500' />
                                                <Eye size={20} className='hover:text-emerald-500' />
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" className="px-4 py-10 text-center text-gray-500">
                                        No item found!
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

export default Inventory
