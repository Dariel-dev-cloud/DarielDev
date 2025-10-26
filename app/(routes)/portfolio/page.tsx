
import ContainerPage from '@/app/components/container'
import PortfolioBox from '@/app/components/portfolio-box'
import TransitionPage from '@/app/components/transition-page'
import { dataPortfolio } from '@/data'
import React from 'react'

export default function PortfolioPage() {
  return (
    <ContainerPage> 
    <TransitionPage/>
    <div className='flex flex-col justify-center h-full'>
         <h1 className='text-2xl leading-tight text-center md:text-4xl md:mb-3'>
          Mis últimos <span className='text-[#f5741c] font-bold'>trabajos realizados</span></h1>
          <div className='relative z-10 grid max-w-5xl gap-6 mx-auto mt-4 md:grid-cols-4'>
            { dataPortfolio.map((data)=>(
                <PortfolioBox key={data.id} data={data} />
            ))}
           

          </div>
    </div>
    </ContainerPage>
  )
}
