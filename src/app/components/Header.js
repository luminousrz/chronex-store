import React from 'react'
import { UserRound } from 'lucide-react';
import { ShoppingCart } from 'lucide-react';
import { Search } from 'lucide-react';
import { Menu } from 'lucide-react';

export default function Header() {
  return (
    <div className='font-archivo mt-5'>
      <div className='sm:flex hidden justify-around items-center'>
        <div className='flex gap-8'>
          <UserRound className='stroke-1 w-5'/>  
          <ShoppingCart className='stroke-1 w-5'/>
          <Search className='stroke-1 w-5'/>    
        </div>
        <div className='font-archivobold text-2xl '>
          chronex
        </div>
        <div>
          <ul className='flex gap-7'>
            <li className='cursor-pointer hover:text-indigo-800 transition duration-150'>New</li>
            <li className='cursor-pointer hover:text-indigo-800 transition duration-150'>Watches</li>
            <li className='cursor-pointer hover:text-indigo-800 transition duration-150'>Brands</li>
          </ul>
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
    </div>
  )
}
