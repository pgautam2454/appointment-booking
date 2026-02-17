import React from 'react'
import Sidebar from '../layouts/Sidebar'
import Topbar from '../layouts/Topbar'
import { Outlet } from 'react-router-dom'

const Dashboard = () => {
    return (
        <div className='flex'>
            <Sidebar />
            <div className="flex-1 flex flex-col min-h-screen bg-gray-50">
                <Topbar />
                <main className='p-6'>
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default Dashboard
