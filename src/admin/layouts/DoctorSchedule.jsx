import React from 'react'

import { MoreHorizontal } from 'lucide-react';
import DoctorRow from './DoctorRow'
const DoctorSchedule = () => {
    return (
        <div className="xl:col-span-1 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold">Doctors' Schedule</h3>
                <MoreHorizontal size={16} className="text-slate-400" />
            </div>
            <div className="space-y-4">
                <DoctorRow name="Dr. Petra Winsbury" dept="General Medicine" status="Available" color="bg-cyan-50 text-cyan-500" />
                <DoctorRow name="Dr. Amena Karim" dept="Orthopedics" status="Unavailable" color="bg-red-50 text-red-400" />
                <DoctorRow name="Dr. Olivia Martinez" dept="Cardiology" status="Available" color="bg-cyan-50 text-cyan-500" />
            </div>
        </div>
    )
}

export default DoctorSchedule