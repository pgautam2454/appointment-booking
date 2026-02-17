import React from 'react'
import { Ellipsis, Paintbrush, Wrench, DatabaseZap, OctagonAlert, Ambulance, ArrowRight } from 'lucide-react'

const ReportCard = () => {
    return (
        <div className='border border-gray-200 p-2 rounded-lg w-70'>
            <div className="flex items-center justify-between">
                <span>
                    <h3 className='font-medium'>Reports</h3>
                </span>
                <span>
                    <Ellipsis size={13} />
                </span>
            </div>
            <div className="mt-3 flex items-center justify-between bg-gray-300 p-1 rounded-lg">
                <div className="flex items-center gap-2">
                    <Paintbrush size={16} className='bg-blue-400 w-7 h-7 p-1 rounded-lg text-white' />
                    <span>
                        <h5 className='font-bold text-sm'>Room Cleaning Needed</h5>
                        <p className='text-xs text-gray-400'>1 minutes ago</p>
                    </span>
                </div>
                <ArrowRight size={16} className='text-gray-400' />
            </div>
            <div className="mt-3 flex items-center justify-between bg-gray-300 p-1 rounded-lg">
                <div className="flex items-center gap-2">
                    <Wrench size={16} className='bg-blue-400 w-7 h-7 p-1 rounded-lg text-white' />
                    <span>
                        <h5 className='font-bold text-sm'>Equipment Maintenanace</h5>
                        <p className='text-xs text-gray-400'>3 minutes ago</p>
                    </span>
                </div>
                <ArrowRight size={16} className='text-gray-400' />
            </div>
            <div className="mt-3 flex items-center justify-between bg-gray-300 p-1 rounded-lg">
                <div className="flex items-center gap-2">
                    <DatabaseZap size={16} className='bg-blue-400 w-7 h-7 p-1 rounded-lg text-white' />
                    <span>
                        <h5 className='font-bold text-sm'>Medication Restock</h5>
                        <p className='text-xs text-gray-400'>5 minutes ago</p>
                    </span>
                </div>
                <ArrowRight size={16} className='text-gray-400' />
            </div>
            <div className="mt-3 flex items-center justify-between bg-gray-300 p-1 rounded-lg">
                <div className="flex items-center gap-2">
                    <OctagonAlert size={16} className='bg-blue-400 w-7 h-7 p-1 rounded-lg text-white' />
                    <span>
                        <h5 className='font-bold text-sm'>HAVC System Issue</h5>
                        <p className='text-xs text-gray-400'>1 hour ago</p>
                    </span>
                </div>
                <ArrowRight size={16} className='text-gray-400' />
            </div>
            <div className="mt-3 flex items-center justify-between bg-gray-300 p-1 rounded-lg">
                <div className="flex items-center gap-2">
                    <Ambulance size={16} className='bg-blue-400 w-7 h-7 p-1 rounded-lg text-white' />
                    <span>
                        <h5 className='font-bold text-sm'>Patient Transport Required</h5>
                        <p className='text-xs text-gray-400'>Yesterday</p>
                    </span>
                </div>
                <ArrowRight size={16} className='text-gray-400' />
            </div>
        </div>
    )
}

export default ReportCard
