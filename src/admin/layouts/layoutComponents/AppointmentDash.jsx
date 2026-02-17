import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const calender = [
    {
        day: 'Wed',
        date: 12
    },
    {
        day: 'Thu',
        date: 13
    },
    {
        day: 'Fri',
        date: 14
    },
    {
        day: 'Sat',
        date: 15
    },
    {
        day: 'Sun',
        date: 16
    },
    {
        day: 'Mon',
        date: 17
    },
    {
        day: 'Tue',
        date: 18
    },
    {
        day: 'Wed',
        date: 19
    },
    {
        day: 'Thu',
        date: 20
    },
    {
        day: 'Fri',
        date: 21
    },
    {
        day: 'Sat',
        date: 22
    },
    {
        day: 'Sun',
        date: 23
    },
    {
        day: 'Mon',
        date: 24
    },
    {
        day: 'Tue',
        date: 25
    },
]

const AppointmentDash = () => {
    return (
        <div>
            <div className="flex items-center justify-between">
                <h3 className='font-medium '>Patient Appointment</h3>
                <p className='text-sm text-gray-400 cursor-pointer'>View All</p>
            </div>
            <div className="flex gap-2 items-center justify-between mt-4 bg-blue-300 rounded-lg p-2">
                <ChevronLeft size={17} />
                {
                    calender.map((item, index) => {
                        return (
                            <div>
                                <span className='flex-col text-center'>
                                    <p className='text-sm'>{item.day}</p>
                                    <p className='text-sm'>{item.date}</p>
                                </span>
                            </div>
                        )
                    })
                }
                <ChevronRight size={17} />
            </div>
        </div>
    )
}

export default AppointmentDash
