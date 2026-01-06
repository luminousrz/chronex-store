import FloatingInput from '@/components/FloatingInput/FloatingInput'
import Link from "next/link";
import React from 'react'

export default function SigupPage() {
  return (
    <div className='register_page min-h-screen flex items-center justify-center font-archivo'>
      <div className='bg-[--registerBox] p-8 rounded-2xl shadow-2xl w-full max-w-md'>
        <h2 className="text-3xl font-bold text-center mb-8 text-[#254173]">Creating new account</h2>
        <form className='space-y-6'>
            
            <FloatingInput label="Email" id="email" type="email" required/>
            <FloatingInput label="Username" id="username" type="text" required/>
            <FloatingInput label="Password" id="password" type="password" required/>

            <div className="flex items-center justify-between">
                <label className="flex items-center text-sm text-black">
                <input type="checkbox" className="mr-2" />
                Remember me
                </label>
                <p className='text-sm text-red-700'>choose strong password</p>
            </div>
            <button
                type="submit"
                className="w-full bg-[#254173] text-white py-3 rounded-lg font-medium hover:bg-blue-900 transition duration-200"
            >
            Creating Account
            </button>
            <div className="flex gap-2 justify-center items-center mt-6 ">
                <p className="text-sm text-gray-600">Do you have an existing account?</p>
                <Link href={`./login`}><p className="text-[#2c3eda] hover:underline"> Login</p></Link>
            </div>
        </form>
      </div>
    </div>
  )
}
