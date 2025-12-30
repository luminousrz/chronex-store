'use client'
import React, { Children, useEffect, useState } from 'react'
import { ThemeProvider } from 'next-themes'

export default function Providers({children}) {
    const [mounted , setMounted] = useState(false)
    useEffect(() =>{
        setMounted(true)
    },[])
    if(!mounted) return null
  return (
    <div>
      <ThemeProvider attribute="class" defaultTheme='light'>
        {children}
      </ThemeProvider>
    </div>
  )
}
