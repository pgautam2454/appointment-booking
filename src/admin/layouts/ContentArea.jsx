import React from 'react'
import { Users, CircleUser, Calendar1, Bed, Ellipsis, TrendingDown, TrendingUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line } from 'recharts';
import PatientPiechart from './layoutComponents/PatientPiechart';
import DoctorScheduleCard from './layoutComponents/DoctorScheduleCard';
import ReportCard from './layoutComponents/ReportCard';
import AppointmentDash from './layoutComponents/AppointmentDash';

const patient = [
    {
        day: '4 july',
        child: 60,
        adult: 35,
        elder: 74,
    },
    {
        day: '5 July',
        child: 87,
        adult: 19,
        elder: 22,
    },
    {
        day: '6 July',
        child: 67,
        adult: 23,
        elder: 53,
    },
    {
        day: '7 July',
        child: 23,
        adult: 43,
        elder: 55,
    },
    {
        day: '8 July',
        child: 12,
        adult: 87,
        elder: 45,
    },
    {
        day: '9 July',
        child: 36,
        adult: 53,
        elder: 47,
    },
    {
        day: '10 July',
        child: 43,
        adult: 97,
        elder: 56,
    }
];

const revenue = [
    {
        name: 'Sun',
        income: 40000,
        expense: 30400
    },
    {
        name: 'Mon',
        income: 44000,
        expense: 20400
    },
    {
        name: 'Tue',
        income: 57899,
        expense: 56000
    },
    {
        name: 'Wed',
        income: 12334,
        expense: 12000
    },
    {
        name: 'Thu',
        income: 98009,
        expense: 56748
    },
    {
        name: 'Fri',
        income: 74564,
        expense: 65464
    },
    {
        name: 'Sat',
        income: 56445,
        expense: 60000
    },
];

const ContentArea = () => {
    return (
        <div>
            <div className="flex gap-2 flex-wrap">
                <div>
                    <div className="flex-3 flex gap-2 justify-between flex-wrap md:items-center">
                        <div className='w-50 border p-2 rounded-lg border-gray-200'>
                            <div className="flex items-center justify-between ">
                                <span className='flex gap-1 items-center'>
                                    <Users size={15} />
                                    <p className='text-gray-500'>Total Invoice</p>
                                </span>
                                <span>
                                    <Ellipsis size={13} />
                                </span>
                            </div>
                            <div className="flex items-center justify-between pt-2">
                                <h3 className='font-medium'>1232</h3>
                                <span className='flex gap-1.5 items-center justify-center bg-blue-300 rounded-lg px-1'>
                                    <TrendingUp size={13} />
                                    <p className='text-xs'> +2.14%</p>
                                </span>
                            </div>
                            <div>
                                <p className='text-xs text-gray-400'>56 more than yesterday</p>
                            </div>
                        </div>
                        <div className='w-50 border border-gray-200 p-2 rounded-lg'>
                            <div className="flex items-center justify-between ">
                                <span className='flex gap-1 items-center'>
                                    <CircleUser size={15} />
                                    <p className='text-gray-500'>Total Patients</p>
                                </span>
                                <span>
                                    <Ellipsis size={13} />
                                </span>
                            </div>
                            <div className="flex items-center justify-between pt-2">
                                <h3 className='font-medium'>951</h3>
                                <span className='flex gap-1.5 items-center justify-center bg-blue-300 rounded-lg px-1'>
                                    <TrendingUp size={13} />
                                    <p className='text-xs'> +2.14%</p>
                                </span>
                            </div>
                            <div>
                                <p className='text-xs text-gray-400'>56 more than yesterday</p>
                            </div>
                        </div>
                        <div className='w-50 border p-2 rounded-lg border-gray-200'>
                            <div className="flex items-center justify-between ">
                                <span className='flex gap-1 items-center'>
                                    <Calendar1 size={15} />
                                    <p className='text-gray-500'>Appointments</p>
                                </span>
                                <span>
                                    <Ellipsis size={13} />
                                </span>
                            </div>
                            <div className="flex items-center justify-between pt-2">
                                <h3 className='font-medium'>128</h3>
                                <span className='flex gap-1.5 items-center justify-center bg-red-200 rounded-lg px-1'>
                                    <TrendingDown size={13} />
                                    <p className='text-xs'> -1.14%</p>
                                </span>
                            </div>
                            <div>
                                <p className='text-xs text-gray-400'>46 less than yesterday</p>
                            </div>
                        </div>
                        <div className='w-50 border p-2 rounded-lg border-gray-200'>
                            <div className="flex items-center justify-between ">
                                <span className='flex gap-1 items-center'>
                                    <Bed size={15} />
                                    <p className='text-gray-500'>Room</p>
                                </span>
                                <span>
                                    <Ellipsis size={13} />
                                </span>
                            </div>
                            <div className="flex items-center justify-between pt-2">
                                <h3 className='font-medium'>321</h3>
                                <span className='flex gap-1.5 items-center justify-center bg-blue-300 rounded-lg px-1'>
                                    <TrendingUp size={13} />
                                    <p className='text-xs'> +1.14%</p>
                                </span>
                            </div>
                            <div>
                                <p className='text-xs text-gray-400'>30 more than yesterday</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-3 items-center mt-4 flex-wrap">
                        <div className="patient border border-gray-300 rounded-lg p-2 w-100">
                            <div className="flex justify-between ">
                                <span>
                                    <h3 className='font-medium'>Patients Overview</h3>
                                    <p className='text-xs text-gray-300'>By Age stages</p>
                                </span>
                                <select className='bg-blue-950  rounded-lg text-white outline-none'>
                                    <option hidden>Filter</option>
                                    <option >Today</option>
                                    <option >Yesterday</option>
                                    <option >Last 3 days</option>
                                    <option >1 week</option>
                                </select>
                            </div>

                            <div className="mt-4">
                                <BarChart
                                    style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
                                    responsive
                                    data={patient}
                                    margin={{
                                        top: 5,
                                        right: 0,
                                        left: 0,
                                        bottom: 5,
                                    }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="day" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar dataKey="child" fill="#8884d8" radius={[10, 10, 0, 0]} />
                                    <Bar dataKey="adult" fill="#82ca9d" radius={[10, 10, 0, 0]} />
                                    <Bar dataKey="elder" fill="#ffc658" radius={[10, 10, 0, 0]} />
                                </BarChart>
                            </div>
                        </div>
                        <div className="revenue border border-gray-300 rounded-lg p-2 w-100">
                            <div className="flex justify-between ">
                                <h3 className='font-medium'>Revenue Overview</h3>
                                <div className="select text-sm items-center flex gap-1.5 bg-gray-300 px-1 py-2 rounded-lg">
                                    <span className='bg-blue-950 text-white p-1 rounded-lg cursor-pointer'> Week</span>
                                    <span className='cursor-pointer'>Month</span>
                                    <span className='cursor-pointer'>Year</span>
                                </div>
                            </div>
                            <div className="mt-4">
                                <LineChart
                                    style={{ width: '100%', maxWidth: '700px', height: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
                                    responsive
                                    data={revenue}
                                    margin={{
                                        top: 5,
                                        right: 0,
                                        left: 0,
                                        bottom: 5,
                                    }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis width="auto" />
                                    <Tooltip />
                                    <Legend />
                                    <Line type="monotone" dataKey="income" stroke="#8884d8" activeDot={{ r: 8 }} />
                                    <Line type="monotone" dataKey="expense" stroke="#82ca9d" />
                                </LineChart>
                            </div>
                        </div>
                    </div>
                    <div className="mt-4 flex gap-2 items-center justify-between flex-wrap">
                        <PatientPiechart />
                        <DoctorScheduleCard />
                        <ReportCard />
                    </div>
                    <div className='mt-4 border border-gray-400 p-2 rounded-lg'>
                        <AppointmentDash />
                    </div>
                </div>
                <div className="right flex-1 border">

                </div>
            </div>
        </div >
    )
}

export default ContentArea
