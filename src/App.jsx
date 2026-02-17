import React from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import AllDoctors from './pages/AllDoctors'
import { Routes, Route, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import About from './pages/About'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Dashboard from './admin/dashboard/Dashboard'
import Register from './pages/Register'
import Errorpage from './pages/Errorpage'
import ContentArea from './admin/layouts/ContentArea'
import Appointment from './admin/dashboard/admnPannel/Appointment'
import Patients from './admin/dashboard/admnPannel/Patients'
import Doctors from './admin/dashboard/admnPannel/Doctors'
import Departments from './admin/dashboard/admnPannel/Departments'
import DoctorSchedule from './admin/dashboard/admnPannel/DoctorSchedule'
import Payments from './admin/dashboard/admnPannel/Payments'
import Inventory from './admin/dashboard/admnPannel/Inventory'
import Message from './admin/dashboard/admnPannel/Message'

const App = () => {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');
  const isAuthPath = location.pathname.startsWith('/login') || location.pathname.startsWith('/register');
  const showMainLayout = !isAdminPath && !isAuthPath;

  return (
    <>
      {showMainLayout && <Navbar />}

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/doctors' element={<AllDoctors />} />
        <Route path='/doctors/:speciality' element={<AllDoctors />} />
        <Route path='/appointment/:docId' element={<AllDoctors />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/admin' element={<Dashboard />} >
          <Route index element={<ContentArea />} />
          <Route path='appointment' element={<Appointment />} />
          <Route path='patient' element={<Patients />} />
          <Route path='doctor' element={<Doctors />} />
          <Route path='department' element={<Departments />} />
          <Route path='schedules' element={<DoctorSchedule />} />
          <Route path='payment' element={<Payments />} />
          <Route path='inventory' element={<Inventory />} />
          <Route path='message' element={<Message />} />
        </Route>
        <Route path='*' element={<Errorpage />} />
      </Routes>
      {showMainLayout && <Footer />}

    </>
  )
}

export default App
