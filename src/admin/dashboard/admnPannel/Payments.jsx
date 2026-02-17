import React from 'react'
import { Eye, Notebook, BadgeCheck, Badge, BadgeAlert, TrendingUp, TrendingDown, FilePenLine, Search, Plus, Trash } from 'lucide-react';

const Payments = () => {
    return (
        <div>
            <div className="flex items-center justify-between mx-2  gap-2 border-b">
                <div className='flex items-center justify-between bg-gray-200 rounded-lg p-1 mb-1  w-60'>
                    <span className='flex gap-2 items-center justify-center'>
                        <Notebook size={20} className='bg-blue-950 w-9 h-9 p-2 rounded-lg text-white' />
                        <span className='text-center'>
                            <p className='text-gray-400'>Total Invoice</p>
                            <h4 className='font-medium text-2xl'>865</h4>
                        </span>
                    </span>
                    <span className='flex bg-blue-400 gap-1 px-1 rounded-lg items-center justify-center'>
                        <TrendingUp size={15} />
                        <p className='text-xs'>+2.14%</p>
                    </span>
                </div>
                <div className='flex items-center justify-between bg-gray-200 rounded-lg p-1 mb-1 w-60'>
                    <span className='flex gap-2 items-center justify-center'>
                        <BadgeCheck size={20} className='bg-blue-950 w-9 h-9 p-2 rounded-lg text-white' />
                        <span className='text-center'>
                            <p className='text-gray-400'>Paid Invoice</p>
                            <h4 className='font-medium text-2xl'>289</h4>
                        </span>
                    </span>
                    <span className='flex bg-blue-400 gap-1 px-1 rounded-lg items-center justify-center'>
                        <TrendingUp size={15} />
                        <p className='text-xs'>+1.40%</p>
                    </span>
                </div>
                <div className='flex items-center justify-between bg-gray-200 rounded-lg p-1 mb-1 w-60'>
                    <span className='flex gap-2 items-center justify-center'>
                        <Badge size={20} className='bg-blue-950 w-9 h-9 p-2 rounded-lg text-white' />
                        <span className='text-center'>
                            <p className='text-gray-400'>Pending Invoice</p>
                            <h4 className='font-medium text-2xl'>98</h4>
                        </span>
                    </span>
                    <span className='flex bg-red-400 gap-1 px-1 rounded-lg items-center justify-center'>
                        <TrendingDown size={15} />
                        <p className='text-xs'>+2.14%</p>
                    </span>
                </div>
                <div className='flex items-center justify-between bg-gray-200 rounded-lg p-1 mb-1 w-60'>
                    <span className='flex gap-2 items-center justify-center'>
                        <BadgeAlert size={20} className='bg-blue-950 w-9 h-9 p-2 rounded-lg text-white' />
                        <span className='text-center'>
                            <p className='text-gray-400'>Overdue</p>
                            <h4 className='font-medium text-2xl'>168</h4>
                        </span>
                    </span>
                    <span className='flex bg-blue-400 gap-1 px-1 rounded-lg items-center justify-center'>
                        <TrendingUp size={15} />
                        <p className='text-xs'>+0.14%</p>
                    </span>
                </div>
            </div>

            <div className=' p-2 rounded-lg'>
                <div className="flex justify-between items-center w-full border-b border-gray-400">
                    <div className="flex gap-2 mb-2">
                        <span className="flex items-center bg-gray-200  rounded-lg px-2 py-2 max-w-md focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                            <Search size={15} className="text-gray-500" />
                            <input
                                type="text"
                                placeholder="Search name, id..."
                                className="bg-transparent border-none outline-none ml-1 w-full text-sm text-gray-700"
                            />
                        </span>

                        <select className='border rounded-lg border-gray-400 outline-none bg-gray-200'>
                            <option hidden>Status</option>
                            <option>All invoice</option>
                            <option>Paid invoice</option>
                            <option>Pending invoice</option>
                        </select>
                    </div>
                    <div className=" mb-2">
                        <span className='flex gap-1 text-white p-2 text-xs bg-blue-900 rounded-lg items-center justify-center'>
                            <Plus size={20} /> Add invoice
                        </span>
                    </div>
                </div>

                <div className="mb-4 overflow-hidden rounded-lg border border-gray-200 shadow-sm mt-2">
                    <table className="min-w-full divide-y divide-gray-200 bg-white text-left text-sm">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 font-semibold text-gray-700">Invoice ID</th>
                                <th className="px-4 py-3 font-semibold text-gray-700">Patient Name</th>
                                <th className="px-4 py-3 font-semibold text-gray-700">Treatment</th>
                                <th className="px-4 py-3 font-semibold text-gray-700">Date</th>
                                <th className="px-4 py-3 font-semibold text-gray-700">Amount</th>
                                <th className="px-4 py-3 font-semibold text-gray-700">Status</th>
                                <th className="px-4 py-3 font-semibold text-gray-700 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            <tr className="hover:bg-gray-50 transition-colors">
                                <td className="whitespace-nowrap px-4 py-4 font-medium text-gray-900">
                                    INV-WNH-001
                                </td>
                                <td className="whitespace-nowrap px-4 py-4  text-gray-900">John Doe</td>
                                <td className="whitespace-nowrap px-4 py-4  text-gray-900 ">
                                    Routine-check-up
                                    <p className='text-xs text-gray-500'>General Medicine</p>
                                </td>
                                <td className="whitespace-nowrap px-4 py-4  text-gray-900">1 July 2024</td>
                                <td className="whitespace-nowrap px-4 py-4  text-gray-900">$ 100</td>
                                <td className="whitespace-nowrap px-4 py-4  text-gray-900">
                                    <span className='px-3 py-1 rounded-full text-xs font-medium border-2 border-blue-700 bg-blue-300 text-white'>
                                        Paid
                                    </span>
                                </td>
                                <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                                    <span className='flex gap-2 cursor-pointer'>
                                        <Eye size={20} className='hover:text-blue-500' />
                                        <FilePenLine size={20} className='hover:text-yellow-500' />
                                    </span>
                                </td>
                            </tr>

                        </tbody>
                    </table>
                </div>
            </div>
        </div>

    )
}

export default Payments;
