"use client"
import Image from "next/image"
import Link from "next/link"
import { TypeAnimation } from "react-type-animation"

function Introduction() {
  return (
    <div className="z-20 w-full bg-[#131424]/60" >
       <div className="z-20 grid items-center h-full p-6 py-20 md:py-0 md:grid-cols-2" >
           <Image 
             src="/home-8.png" 
             width="300" 
             height="400" 
             alt="Profile pic" 
             className="object-contain"
             style={{ backgroundColor: 'transparent' }}
           />
           <div className="flex flex-col justify-center max-w-md">
            <h1 className="mb-5 text-2xl leading-tight text-center md:text-left
            md:text-4xl md:mb-10">
            Si puedes imaginarlo, <br />
            <TypeAnimation 
            sequence={[
            "puedes programarlo",
            1000,
            "puedes optimizarlo",
            1000,
            "puedes implementarlo",
            1000,
            "puedes desarrollarlo",
            1000
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="block font-bold text-[#f5741c]"
            />
            </h1>
             <p className="mx-auto mb-2 text-xl md:mx-0 md:mb-8">
                Soy Dariel Ortega, un desarrollador web apasionado por crear soluciones digitales innovadoras y funcionales. Con experiencia en tecnologías modernas, me especializo en transformar ideas en experiencias web impactantes.
             </p>
             <div className="flex items-center justify-center gap-3 md:justify-start md:gap-10">
                 <Link 
                 href='/portfolio' 
                 className="px-3 py-2 transition-all border-2 cursor-pointer text-md w-fit 
                 rounded-xl hover:shadow-xl hover:shadow-white/50">
                    Ver Proyectos
                 </Link>

                 <Link 
                 href= "https://wa.me/+5354685931" 
                 className="px-3 py-2 transition-all border-2 border-[#f5741c] cursor-pointer text-md text-[#f5741c] w-fit 
                 rounded-xl hover:shadow-xl hover:shadow-[#f5741c]">
                    Contacta conmigo
                 </Link>
             </div>
           </div>
       </div>
    </div>
  )
}

export default Introduction