"use client";
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const LangaugeToggle = ({addr}) => {
  return (
    <div>
        <Link href={addr? addr : "/"} className="flex z-[1000] fixed right-[20px] bottom-[50px] cursor-pointer items-center bg-[var(--accent)] p-1 rounded-lg"   >
        <Image src={'/language.png'} width={40} height={80} alt="Smart city logo" />
      
      </Link>

    </div>
  )
}

export default LangaugeToggle
