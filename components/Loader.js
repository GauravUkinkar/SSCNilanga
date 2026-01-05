"use client";
import React from 'react'
import { Ring } from 'ldrs/react'
import 'ldrs/react/Ring.css'

const Loader = () => {
  return (
    <div className=' top-0 left-0 h-screen w-screen fixed flex items-center justify-center  !z-100 bg-black/80'>




<Ring
  size="90"
  stroke="5"
  bgOpacity="0"
  speed="2"
  color="var(--white)" 
/>
        
    </div>
  )
}

export default Loader