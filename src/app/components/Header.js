import React from 'react'
import { UserRound } from 'lucide-react';
import { ShoppingCart } from 'lucide-react';
import { Search } from 'lucide-react';

export default function Header() {
  return (
    <div className='font-archivo mt-5'>
      <div className='flex justify-around items-center'>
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
            <li>New</li>
            <li>Watches</li>
            <li>Brands</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
