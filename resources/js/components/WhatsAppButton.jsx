import { m } from 'framer-motion';
import { BRAND, buildWhatsappUrl } from '../data/domitechData';

const whatsappUrl = buildWhatsappUrl(
    `Hola DomiTech, estoy en ${BRAND.city} y quisiera consultar por sus servicios.`
);

export default function WhatsAppButton() {
    return (
        <m.a
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.5, type: 'spring', stiffness: 320, damping: 24 }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.96 }}
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar con DomiTech por WhatsApp"
            className="fixed bottom-4 right-4 z-[500] flex h-12 w-12 items-center justify-center rounded-full border border-[#d9915f]/65 bg-[#111317]/95 text-white shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-md transition-colors hover:border-[#f3c19b] hover:bg-[#191512] lg:bottom-6 lg:right-6 lg:h-auto lg:w-auto lg:gap-2.5 lg:px-4 lg:py-2.5"
        >
            <span className="relative flex items-center justify-center">
                <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                >
                    <path
                        fill="#25D366"
                        d="M20.52 3.48A11.78 11.78 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.16 1.6 5.97L.05 24l6.24-1.64a11.9 11.9 0 0 0 5.78 1.47h.01C18.65 23.83 24 18.48 24 11.9c0-3.18-1.24-6.17-3.48-8.42ZM12.08 21.82h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.7.97.99-3.61-.23-.37a9.83 9.83 0 0 1-1.51-5.29c0-5.48 4.46-9.93 9.95-9.93 2.66 0 5.16 1.04 7.03 2.92a9.87 9.87 0 0 1 2.91 7.02c0 5.48-4.46 9.93-9.94 9.93Zm5.45-7.44c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.19 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"
                    />
                </svg>
                <span className="animate-pulse-soft absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#25D366]" />
            </span>
            <span className="font-brand hidden text-[10px] font-bold uppercase tracking-[0.1em] lg:inline">
                WhatsApp
            </span>
        </m.a>
    );
}
