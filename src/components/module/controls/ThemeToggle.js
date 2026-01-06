'use client'
import React, { useEffect, useState } from 'react'
import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
    const {theme , setTheme} = useTheme()
    const [mounted , setMounted] = useState(false)
    useEffect(() => {
        setMounted(true)
    },[])
    if(!mounted) return null

    const isDark = theme === 'dark'
  return (
      <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${isDark ? 'bg-[#334e73]' : 'bg-[#d2deef]'}`}
    >
      <span
        className={`absolute top-1 left-1 w-5 h-5 rounded-full
        flex items-center justify-center text-lg
        transition-all duration-300 ease-in-out ${isDark ? 'translate-x-7' : 'translate-x-0'}`}
      >
        {isDark ? <Moon/> : <Sun/>}
      </span>
    </button>
    
  )
}
