export const BRAND = {
    name: 'DomiTech',
    city: 'Tumbes, Perú',
    phone: '51908074316',
    phoneDisplay: '+51 908 074 316',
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
        image: '/images/services/flasheo-consolas.jpg',
        imageFit: 'cover',
        alt: 'Perrito DomiTech flasheando consolas PS2, PS3 y PS4',
        items: [
            {
                badge: 'PS2',
                title: 'Flasheo PS2',
                desc: 'FreeMcBoot + OPL para jugar desde USB o disco duro.',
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
        image: '/images/services/mantenimiento-completo.png',
        imageFit: 'contain',
        alt: 'Mantenimiento completo interno de consola PlayStation - DomiTech',
        gallery: [
            { label: 'Completo', src: '/images/services/mantenimiento-completo.png' },
            { label: 'Limpieza', src: '/images/services/limpieza-interna.png' },
            { label: 'Pasta', src: '/images/services/pasta-termica.png' },
            { label: 'Ventilador', src: '/images/services/ventilacion.png' },
        ],
        items: [
            {
                badge: '01',
                title: 'Limpieza interna',
                desc: 'Retiro total de polvo en ventilador, placa y disipador.',
            },
            {
                badge: '02',
                title: 'Pasta térmica MX-4',
                desc: 'Menor ruido y mejores temperaturas en el clima de Tumbes.',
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
        image: '/images/services/limpieza-pc.jpg',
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
        summary: 'Limpieza interna + pasta Arctic MX-4 para tu consola.',
        features: [
            'Limpieza interna y ventilador',
            'Limpieza de disipador',
            'Pasta térmica Arctic MX-4',
            'Prueba final',
        ],
        featured: false,
        whatsappText:
            'Hola DomiTech, me interesa el plan Esencial (S/69) en Tumbes.',
    },
    {
        id: 'plus',
        name: 'Plus',
        tag: 'Más elegido',
        price: 'S/ 99',
        summary: 'Mantenimiento completo + revisión térmica y de disco.',
        features: [
            'Todo lo del plan Esencial',
            'Diagnóstico de HDD / SSD',
            'Control de temperaturas',
            'Revisión general de puertos',
        ],
        featured: true,
        whatsappText:
            'Hola DomiTech, me interesa el plan Plus (S/99) en Tumbes.',
    },
    {
        id: 'pro',
        name: 'Pro',
        tag: 'Revisión total',
        price: 'S/ 139',
        summary: 'Limpieza profunda de fuente, lector y sistema térmico.',
        features: [
            'Todo lo del plan Plus',
            'Limpieza profunda de fuente',
            'Revisión de thermal pads y lector',
            'Fotos del proceso',
        ],
        featured: false,
        whatsappText:
            'Hola DomiTech, me interesa el plan Pro (S/139) en Tumbes.',
    },
];

/* =========================================================
   CONFIANZA
========================================================= */

export const TRUST_ITEMS = [
    {
        number: '01',
        title: 'Fotos del proceso',
        text: 'Te mostramos cómo trabajamos tu consola o PC.',
    },
    {
        number: '02',
        title: 'Sin sorpresas',
        text: 'Nada se cambia ni se cobra sin tu autorización.',
    },
    {
        number: '03',
        title: 'Atención en Tumbes',
        text: 'Trato directo, honesto y prueba antes de entregar.',
    },
];

/* =========================================================
   ACCESOS RÁPIDOS DE CONTACTO
========================================================= */

export const QUICK_TOPICS = [
    {
        id: 'flasheo',
        label: 'Flasheo PS2 / PS3 / PS4',
        message: 'Hola DomiTech, estoy en Tumbes y quiero cotizar flasheo para mi PlayStation.',
    },
    {
        id: 'consola',
        label: 'Mantenimiento Consolas',
        message: 'Hola DomiTech, estoy en Tumbes y quiero mantenimiento para mi PS2 / PS3 / PS4.',
    },
    {
        id: 'pc',
        label: 'Limpieza / Mejora PC o Laptop',
        message: 'Hola DomiTech, estoy en Tumbes y quiero limpieza, optimización o mejora para mi PC / laptop.',
    },
    {
        id: 'office',
        label: 'Activación Office / Windows',
        message: 'Hola DomiTech, estoy en Tumbes y necesito activación de Office o instalación de Windows.',
    },
];
