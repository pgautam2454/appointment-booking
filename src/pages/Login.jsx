import React, { useState } from 'react'
import { Mail, Lock } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'

const Login = () => {

    const mynav = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Login Admin:', { email, password })
        if (email === 'admin@gmail.com' && password === '123@abc') {
            toast.success('Welcom to Dashboard', { position: 'top-left', theme: 'dark', autoClose: 2000 })
            setTimeout(() => {
                mynav('/admin')
            }, 2000)
        }
        else if (email === '' && password === '') {
            toast.error('email & password required')
        }
        else {
            toast.error('worng email & password')
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8">
                <ToastContainer />
                <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
                    Welcome Back
                </h2>
                <form onSubmit={handleSubmit} className='space-y-4'>
                    <div>
                        <label className="flex gap-2 text-sm font-medium text-gray-700 py-3"><Mail className='text-xs' />Email Address</label>
                        <input
                            type="email"
                            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400
                         focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="flex gap-2 text-sm font-medium text-gray-700 py-3">  <Lock />Password</label>
                        <input
                            type="password"
                            className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400
                         focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                            placeholder=""
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center justify-between text-sm pt-1.5">
                        <label className="flex items-center text-gray-600">
                            <input type="checkbox" className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 mr-2" />
                            Remember me
                        </label>
                        <Link to="#" className="font-medium text-indigo-600 hover:text-indigo-500">
                            Forgot password?
                        </Link>
                    </div>
                    <button
                        type="submit"
                        className="cursor-pointer w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150"
                    >
                        Login
                    </button>
                </form>
                <p className="mt-6 text-center text-sm text-gray-600">
                    Don't have an account?{' '}
                    <Link to="/register" className="font-medium text-indigo-600 hover:text-indigo-500">
                        Create account
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default Login
