import React from 'react'
import { UserRound } from 'lucide-react';
import { ShoppingCart } from 'lucide-react';
import { Menu } from 'lucide-react';
import { Search } from 'lucide-react';

import ThemeToggle from './module/controls/ThemeToggle';
import Link from 'next/link';

export default function Header() {
  return (
    
      <div className='font-archivo mt-5 pb-5 px-8 shadow-md'>
        <div className="sm:flex justify-around items-center hidden">
          <div className="flex gap-8 items-center justify-center w-[238px]">
            <Link href={`./login`}><UserRound className="stroke-1 w-5" /></Link>
            <ShoppingCart className="stroke-1 w-5" />
            <ThemeToggle/>
          </div>

          <div className="font-archivobold text-2xl text-indigo-950">
            chronex
          </div>

          <div className="flex">
            <div className="relative flex items-center bg-[--searchBox] 0 w-[100%] rounded-md">
              <Search className="absolute left-2 text-[#747e8d] w-4" />
              <input
                type="text"
                placeholder="searching.."
                className="pl-8 pr-3 py-1 bg-transparent outline-0 text-gray-700 placeholder:text-[14px]"
              />
            </div>
          </div>
        </div>

        
        <div className='flex sm:hidden justify-around items-center'>
            <div className='flex gap-8'>
              <UserRound className='stroke-1 w-5'/>
              <Search className='stroke-1 w-5'/> 
            </div>
            <div className='font-archivobold text-2xl'>chronex</div>
            <div className='flex gap-8'>
              <ShoppingCart className='stroke-1 w-5'/>
              <Menu className='stroke-1 w-5'/>
            </div>
        </div>
        
        <div className='flex justify-center mt-5'>
            <ul className='flex gap-5'>
              <li className='cursor-pointer hover:text-indigo-800 transition duration-150'>New</li>
              <li className='cursor-pointer hover:text-indigo-800 transition duration-150'>Watches</li>
              <li className='cursor-pointer hover:text-indigo-800 transition duration-150'>Brands</li>
              <li className='cursor-pointer hover:text-indigo-800 transition duration-150'>Categories</li>
              <li className='cursor-pointer hover:text-indigo-800 transition duration-150'>Popular</li>
              <li className='cursor-pointer hover:text-indigo-800 transition duration-150'>Blog</li>
            </ul>
          </div>
      </div>
    
  )
}
