import { useEffect, useState } from 'react';

const SECTIONS = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'servicios', label: 'Servicios' },
    { id: 'planes', label: 'Planes' },
    { id: 'confianza', label: 'Confianza' },
    { id: 'contacto', label: 'Contacto' },
];

export default function SectionDots() {
    const [activeId, setActiveId] = useState('inicio');

    useEffect(() => {
        const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
        if (!els.length || typeof IntersectionObserver === 'undefined') return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                }
            },
            { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
        );

        els.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <nav
            aria-label="Navegación rápida por secciones"
            className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 rounded-full border border-white/15 bg-black/55 px-1.5 py-2.5 backdrop-blur-md xl:flex"
        >
            {SECTIONS.map((sec) => {
                const active = activeId === sec.id;
                return (
                    <a
                        key={sec.id}
                        href={`#${sec.id}`}
                        title={sec.label}
                        aria-label={`Ir a ${sec.label}`}
                        className={`block rounded-full transition-all duration-300 ${
                            active
                                ? 'h-5 w-2 bg-[#e2a77c] shadow-[0_0_10px_rgba(226,167,124,0.8)]'
                                : 'h-2 w-2 bg-white/30 hover:bg-white/70'
                        }`}
                    />
                );
            })}
        </nav>
    );
}
