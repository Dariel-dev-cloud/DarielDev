import Link from "next/link";
import CircleImage from "@/app/components/circle-image";
import SliderServices from "@/app/components/slider-services";
import TransitionPage from "@/app/components/transition-page";


const ServicesPage = () => {
    return (
        <>
           <TransitionPage />
            <CircleImage />
            <div className="grid items-center justify-center h-screen max-w-5xl gap-6 mx-auto md:grid-cols-2">
                <div className="max-w-[450px] mt-32 md:mt-0 ">

               <h1 className="text-2xl leading-tight text-center md:text-left md:text-4xl md:mb-5">Mis 
               <span className="font-bold text-[#f5741c]"> servicios.</span></h1>
               <p className="mb-3 text-xl text-gray-300">Ofrezco servicios de desarrollo web frontend especializados en la 
               creación de sitios web y aplicaciones atractivas y funcionales. Utilizando las últimas tecnologías, como HTML, CSS y JavaScript,
               diseño interfaces de usuario intuitivas y responsivas que reflejan la identidad de marca de mis clientes y mejoran su presencia en línea.</p>
               <Link href="https://wa.me/+5354685931" target="_blank" className="px-3 py-2 rounded-lg bg-[#f5741c] hover:bg-[#f5741c]/65" >Contacta conmigo</Link>
                </div>
                <div>
                    <SliderServices />
                </div>
            </div>
        </>
    );
}

export default ServicesPage;
