export const BRAND = {
    name: 'DomiTech',
    city: 'Tumbes, Perú',
    phone: '51908074316',
    phoneDisplay: '+51 908 074 316',
    tiktokHandle: '@domitechh_',
    tiktokUrl: 'https://www.tiktok.com/@domitechh_',
    facebookName: 'DomiTech',
};

export function buildWhatsappUrl(message) {
    return `https://wa.me/${BRAND.phone}?text=${encodeURIComponent(message)}`;
}

/* =========================================================
   SERVICIOS PRINCIPALES (CONCISOS Y CLAROS)
========================================================= */

export const SERVICE_TABS = [
    {
        id: 'flasheo',
        label: 'Flasheo',
        shortLabel: 'PS2 · PS3 · PS4',
        title: 'Flasheo de Consolas',
        subtitle: 'PS2, PS3 y PS4 listas para jugar sin forzar el lector.',
        image: '/images/services/flasheo-consolas.webp',
        imageFit: 'cover',
        alt: 'Perrito DomiTech flasheando consolas PS2, PS3 y PS4',
        items: [
            {
                badge: 'PS2',
                title: 'Flasheo PS2',
                desc: 'Fortuna / FreeMcBoot + OPL para jugar desde USB o disco duro.',
            },
            {
                badge: 'PS3',
                title: 'Flasheo PS3',
                desc: 'HEN / CFW, tiendas y control de ventilador.',
            },
            {
                badge: 'PS4',
                title: 'Flasheo PS4',
                desc: 'GoldHEN según versión compatible (revisión gratis).',
            },
        ],
        ctaText: 'Consultar flasheo',
        whatsappText:
            'Hola DomiTech, estoy en Tumbes y quiero consultar por el flasheo de mi consola (PS2 / PS3 / PS4).',
    },
    {
        id: 'mantenimiento',
        label: 'Mantenimiento',
        shortLabel: 'PS2 · PS3 · PS4',
        title: 'Mantenimiento de Consolas',
        subtitle: 'Limpieza profunda y cambio de pasta térmica para PS2, PS3 y PS4.',
        image: '/images/services/mantenimiento-completo.webp',
        imageFit: 'contain',
        alt: 'Mantenimiento completo interno de consola PlayStation - DomiTech',
        gallery: [
            { label: 'Completo', src: '/images/services/mantenimiento-completo.webp' },
            { label: 'Limpieza', src: '/images/services/limpieza-interna.webp' },
            { label: 'Pasta', src: '/images/services/pasta-termica.webp' },
            { label: 'Ventilador', src: '/images/services/ventilacion.webp' },
        ],
        items: [
            {
                badge: '01',
                title: 'Limpieza interna',
                desc: 'Retiro total de polvo en ventilador, placa y disipador.',
            },
            {
                badge: '02',
                title: 'Pasta térmica Arctic MX-4 y MX-6',
                desc: 'MX-4 en el plan Esencial o MX-6 en el plan Plus (mayor rendimiento térmico y menos ruido).',
            },
            {
                badge: '03',
                title: 'PS2, PS3 y PS4',
                desc: 'Atendemos Fat, Slim, Super Slim y Pro con prueba final.',
            },
        ],
        ctaText: 'Agendar mantenimiento',
        whatsappText:
            'Hola DomiTech, estoy en Tumbes y quiero consultar por el mantenimiento de mi PS2 / PS3 / PS4.',
    },
    {
        id: 'pc-laptop',
        label: 'PC y Laptop',
        shortLabel: 'Limpieza · Office',
        title: 'PC, Laptops y Software',
        subtitle: 'Mantenimiento físico, mejoras de rendimiento y programas listos.',
        image: '/images/services/limpieza-pc.webp',
        imageFit: 'cover',
        alt: 'Limpieza y mantenimiento de PC y laptop - DomiTech Tumbes',
        items: [
            {
                badge: 'LIMPIEZA',
                title: 'Mantenimiento PC y Laptop',
                desc: 'Limpieza interna completa y cambio de pasta térmica.',
            },
            {
                badge: 'MEJORAS',
                title: 'Optimización y Upgrades',
                desc: 'Aceleramos tu PC, instalamos disco SSD y más RAM.',
            },
            {
                badge: 'OFFICE',
                title: 'Windows y Activación Office',
                desc: 'Formateo limpio, drivers y activación de Office y programas.',
            },
        ],
        ctaText: 'Consultar soporte PC',
        whatsappText:
            'Hola DomiTech, estoy en Tumbes y necesito mantenimiento, optimización o activación de Office para mi PC / laptop.',
    },
];

/* =========================================================
   PLANES CONCISOS
========================================================= */

export const PLANS = [
    {
        id: 'esencial',
        name: 'Esencial',
        tag: 'Mantenimiento',
        price: 'S/ 69',
        pasteName: 'Arctic MX-4',
        pasteNote:
            'Pasta térmica confiable de buen rendimiento para mantenimiento estándar y uso diario.',
        summary: 'Limpieza interna completa + pasta térmica Arctic MX-4.',
        features: [
            'Limpieza interna y ventilador',
            'Limpieza de disipador',
            'Pasta térmica Arctic MX-4',
            'Prueba final de funcionamiento',
        ],
        featured: false,
        whatsappText:
            'Hola DomiTech, me interesa el plan Esencial (S/69 con Arctic MX-4) en Tumbes.',
    },
    {
        id: 'plus',
        name: 'Plus',
        tag: 'Más elegido',
        price: 'S/ 99',
        pasteName: 'Arctic MX-6 · Mayor rendimiento',
        pasteNote:
            'Rinde hasta 20% más que la MX-4: transfiere mejor el calor, logra menores temperaturas, menos ruido del ventilador y mayor durabilidad.',
        summary:
            'Mantenimiento completo con Arctic MX-6 (superior a la MX-4) + revisión térmica y de disco.',
        features: [
            'Limpieza interna completa + pasta Arctic MX-6',
            'Diagnóstico de HDD / SSD',
            'Control de temperaturas',
            'Revisión general de puertos y fotos del proceso',
        ],
        featured: true,
        whatsappText:
            'Hola DomiTech, me interesa el plan Plus (S/99 con Arctic MX-6) en Tumbes.',
    },
];

/* =========================================================
   CONFIANZA
========================================================= */

export const TRUST_ITEMS = [
    {
        number: '01',
        icon: 'camera',
        title: 'Fotos del proceso',
        text: 'Te mostramos cómo trabajamos tu consola o PC paso a paso.',
    },
    {
        number: '02',
        icon: 'shield',
        title: 'Sin sorpresas',
        text: 'Nada se cambia ni se cobra sin tu autorización previa.',
    },
    {
        number: '03',
        icon: 'mappin',
        title: 'Atención en Tumbes',
        text: 'Trato directo, honesto y prueba completa antes de entregar.',
    },
];

/* =========================================================
   ACCESOS RÁPIDOS DE CONTACTO
========================================================= */

export const QUICK_TOPICS = [
    {
        id: 'flasheo',
        icon: 'gamepad',
        label: 'Flasheo PS2 / PS3 / PS4',
        sub: 'Fortuna, HEN, CFW y GoldHEN',
        message: 'Hola DomiTech, estoy en Tumbes y quiero cotizar flasheo para mi PlayStation.',
    },
    {
        id: 'consola',
        icon: 'wrench',
        label: 'Mantenimiento Consolas',
        sub: 'Limpieza + Arctic MX-4 o MX-6',
        message: 'Hola DomiTech, estoy en Tumbes y quiero mantenimiento para mi PS2 / PS3 / PS4.',
    },
    {
        id: 'pc',
        icon: 'laptop',
        label: 'Limpieza / Mejora PC o Laptop',
        sub: 'SSD, RAM y optimización',
        message: 'Hola DomiTech, estoy en Tumbes y quiero limpieza, optimización o mejora para mi PC / laptop.',
    },
    {
        id: 'office',
        icon: 'monitor',
        label: 'Activación Office / Windows',
        sub: 'Formateo, drivers y Office',
        message: 'Hola DomiTech, estoy en Tumbes y necesito activación de Office o instalación de Windows.',
    },
];
