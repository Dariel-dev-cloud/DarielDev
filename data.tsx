import { BookText, CodeSquare, HomeIcon, UserRound, Twitter, Mail, MessageCircle, Instagram, Facebook, Crop, Pencil, Computer, Book, Rocket} from "lucide-react";

export const socialNetworks = [
    {
        id: 2,
        logo: <Mail size={30} strokeWidth={1} />,
        src: "mailto:ortegasorzanod@gmail.com",
    },
    {
        id: 3,
        logo: <MessageCircle size={30} strokeWidth={1} />,
        src: "https://wa.me/+5354685931",
    },
    {
        id: 1,
        logo: <Twitter size={30} strokeWidth={1} />,
        src: "https://x.com/DarielOrtega5?s=09",
    },
    
    {
        id: 4,
        logo: <Instagram size={30} strokeWidth={1} />,
        src: "https://www.instagram.com/dariel.ortega.54?igsh=MWdtM3RkcXdxMTJnZQ==",
    },
    {
        id: 5,
        logo: <Facebook size={30} strokeWidth={1} />,
        src: "https://www.facebook.com/share/1GmJ6WmnyP/",
    },
];


export const itemsNavbar = [
    {
        id: 1,
        title: "Home",
        icon: <HomeIcon size={25} color="#fff" strokeWidth={1} />,
        link: "/",
    },
    {
        id: 2,
        title: "User",
        icon: <UserRound size={25} color="#fff" strokeWidth={1} />,
        link: "/about-me",
    },
    {
        id: 3,
        title: "Book",
        icon: <BookText size={25} color="#fff" strokeWidth={1} />,
        link: "/services",
    },
    {
        id: 4,
        title: "Target",
        icon: <CodeSquare size={25} color="#fff" strokeWidth={1} />,
        link: "/portfolio",
    },
];

export const dataAboutPage = [
    {
        id: 1,
        title: "Inicio de la carrera de Ingeniería en Ciencias Informáticas",
        subtitle: "Universidad de las Ciencias Informáticas (UCI)",
        description:
            "Comencé mis estudios universitarios en Ingeniería en Ciencias Informáticas, adquiriendo una sólida base en programación, algoritmos, bases de datos y desarrollo de software.",
        date: "Septiembre 2021",
    },
    {
        id: 2,
        title: "Asignatura de Proyecto de Investigación y Desarrollo (PID)",
        subtitle: "Centro de desarrollo CESIM - UCI",
        description:
            "Durante esta asignatura trabajé en la actualización de un visor web utilizando React, lo que me permitió adentrarme en el ecosistema del desarrollo frontend moderno.",
        date: "Enero 2022",
    },
    {
        id: 3,
        title: "Inicio de la tesis de culminación de estudios",
        subtitle: "Proyecto XaviaPacsWeb",
        description:
            "Desarrollé el visor del sistema XaviaPacsWeb empleando React, aplicando buenas prácticas en arquitectura de componentes, manejo de estado y optimización del rendimiento. Este proyecto consolidó mis habilidades en desarrollo web moderno.",
        date: "Enero 2024",
    },
    {
        id: 4,
        title: "Graduación como Ingeniero en Ciencias Informáticas",
        subtitle: "Universidad de las Ciencias Informáticas (UCI)",
        description:
            "Finalicé mis estudios universitarios y obtuve el título de Ingeniero en Ciencias Informáticas, marcando el cierre de una importante etapa académica y el inicio de mi carrera profesional.",
        date: "Diciembre 2024",
    },
    {
        id: 5,
        title: "Inicio laboral en el sistema de gestión académica Akademos",
        subtitle: "Dirección de informatización - UCI",
        description:
            "Comencé a trabajar en el desarrollo del sistema de gestión académica Akademos, participando en la implementación de nuevas funcionalidades, mantenimiento del sistema y mejora de la experiencia del usuario.",
        date: "Enero 2025",
    },
]

export const dataCounter = [
    {
        id: 0,
        endCounter: 3,
        text: "Años de experiencia",
        lineRight: true,
        lineRightMobile: true,
    },
    {
        id: 1,
        endCounter: 5,
        text: "Clientes satisfechos",
        lineRight: true,
        lineRightMobile: false,
    },
    {
        id: 2,
        endCounter: 20,
        text: "Proyectos finalizados",
        lineRight: true,
        lineRightMobile: true,
    },
    {
    id: 3,
    endCounter: 7,
    text: "Tecnologías dominadas",
    lineRight: false,
    lineRightMobile: false,
},

];

export const serviceData = [
    {
        icon: <Crop />,
        title: "Branding",
        description: "Desarrollo de una identidad de marca sólida y coherente, incluyendo diseño de logotipo, colores y elementos visuales",
    },
    {
        icon: <Pencil />,
        title: "Diseño web",
        description: "Diseño creativo y profesional de interfaces web intuitivas y atractivas, centradas en la experiencia del usuario",
    },
    {
        icon: <Computer />,
        title: "Desarrollo web",
        description: "Diseño y desarrollo de sitios web a medida, adaptados a tus necesidades",
    },
    {
        icon: <Book />,
        title: "Copywriting",
        description: "Creación de contenido persuasivo y atractivo que capta la atención de tu audiencia",
    },
    {
        icon: <Rocket />,
        title: "SEO",
        description: "Optimización de tu presencia en línea mediante estrategias de SEO avanzadas, ",
    },
];

export const dataPortfolio = [
    {
        id: 1,
        title: "GoCart Ecommerce",
        image: "/gocart.jpg",
        urlGithub: "https://github.com/Dariel-dev-cloud/gocart.git",
        urlDemo: "https://gocart-topaz.vercel.app/",
    },
    {
        id: 2,
        title: "Quick Ecommerce",
        image: "/quickCart.jpg",
        urlGithub: "https://github.com/Dariel-dev-cloud/QuickCart.git",
        urlDemo: "https://quick-cart-five-smoky.vercel.app/",
    },
    {
        id: 3,
        title: "Aplicación Clima",
        image: "/clima.jpg",
        urlGithub: "https://github.com/Dariel-dev-cloud/app-clima",
        urlDemo: "https://app-clima-one-tawny.vercel.app/",
    },
    {
        id: 4,
        title: "Web Tesla",
        image: "/webTesla.jpg",
        urlGithub: "https://github.com/Dariel-dev-cloud/Web-Tesla.git",
        urlDemo: "https://probando-astro-clontesla.netlify.app",
    },
    {
        id: 5,
        title: "Juego Arkanoid",
        image: "/Arkanoid.jpg",
        urlGithub: "https://github.com/Dariel-dev-cloud/ARKANOID-GAME.git",
        urlDemo: "https://arkanoid-game-gray.vercel.app",
    },
    {
        id: 6,
        title: "Animacion de Scroll",
        image: "/moto_scroll.jpg",
        urlGithub: "https://github.com/Dariel-dev-cloud/animacion-scroll-dariel.git",
        urlDemo: "https://animacion-scroll-dariel.vercel.app",
    },
    {
        id: 7,
        title: "Web Velada",
        image: "/velada.jpg",
        urlGithub: "https://github.com/Dariel-dev-cloud/clonVelada.git",
        urlDemo: "https://heroic-chimera-bd000d.netlify.app",
    },
    {
        id: 8,
        title: "Paint en la web",
        image: "/paint.jpg",
        urlGithub: "https://github.com/Dariel-dev-cloud/Clon-Paint-.git",
        urlDemo: "https://clon-paint-nine.vercel.app",
    },
    {
        id: 9,
        title: "Juego Tic Tac Toe",
        image: "/ticTac.jpg",
        urlGithub: "https://github.com/Dariel-dev-cloud/tic-tact-toe.git",
        urlDemo: "https://tic-tac-toe-dariel.netlify.app",
    },
    {
        id: 10,
        title: "Versión Básica de Excel",
        image: "/excel2.jpg",
        urlGithub: "https://github.com/Dariel-dev-cloud/excel-js.git",
        urlDemo: "https://excel-js-dariel.vercel.app",
    },
    {
        id: 11,
        title: "Animacion de tinder",
        image: "/tinder.jpg",
        urlGithub: "https://github.com/Dariel-dev-cloud/Tinder-Swipe.git",
        urlDemo: "https://tinder-swipe-dariel.vercel.app",
    }
];
