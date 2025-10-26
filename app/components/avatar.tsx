import React from 'react'
import Image from 'next/image'
import MotionTransition from './transition-component'

export default function Avatar() {
  return (
   <MotionTransition position='bottom' className='bottom-0 right-0 hidden md:inline-block md:absolute '  >
     <Image src="/avatar-5.png" alt="Avatar" width={300} height={300}
     className='w-full h-full ' />
   </MotionTransition>
  )
}
