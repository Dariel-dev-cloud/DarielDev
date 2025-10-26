import Avatar from '@/app/components/avatar'
import ContainerPage from '@/app/components/container'
import CounterServices from '@/app/components/counter-services'
import Timeline from '@/app/components/time-line'
import TransitionPage from '@/app/components/transition-page'
import React from 'react'

export default function PageAboutMe() {
  return (
    <>
    <TransitionPage />
    <ContainerPage>
      <Avatar />
      <h1 className='text-2xl leading-tight text-center md:text-left md:text-5xl md:mt-10 '> Toda mi{' '}
        <span className='font-bold text-[#f5741c]' >trayectoria profesional</span>
      </h1>
      <CounterServices/>
    </ContainerPage>
    <Timeline/>
    </>
  )
}
