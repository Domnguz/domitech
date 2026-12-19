import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND, buildWhatsappUrl } from '../data/domitechData';

const links = [
    { id: 'inicio', name: 'Inicio', href: '#inicio' },
    { id: 'servicios', name: 'Servicios', href: '#servicios' },
    { id: 'planes', name: 'Planes', href: '#planes' },
    { id: 'confianza', name: 'Confianza', href: '#confianza' },
    { id: 'contacto', name: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeId, setActiveId] = useState('inicio');

    const whatsappUrl = buildWhatsappUrl(
        `Hola DomiTech, estoy en ${BRAND.city} y quiero consultar por sus servicios.`
    );

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 18);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const sections = links
            .map((l) => document.getElementById(l.id))
            .filter(Boolean);

        if (!sections.length || typeof IntersectionObserver === 'undefined') return;

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setActiveId(entry.target.id);
                    }
                }
            },
            { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 }
        );

        sections.forEach((sec) => observer.observe(sec));
        return () => observer.disconnect();
    }, []);

    return (
        <header
            className={`sticky top-0 z-50 transition-all duration-300 ${
                scrolled
                    ? 'border-b border-[#c17a4b]/25 bg-[#060709]/90 shadow-[0_12px_36px_rgba(0,0,0,0.55)] backdrop-blur-xl'
                    : 'border-b border-white/10 bg-[#060606]/82 backdrop-blur-md'
            }`}
        >
            <div className="domi-container flex h-[var(--nav-h)] items-center justify-between gap-3">
                {/* LOGO */}
                <a href="#inicio" className="group flex shrink-0 items-center gap-2 sm:gap-2.5">
                    <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#121417] p-0.5 transition-colors group-hover:border-[#d9915f]/60">
                        <img
                            src="/images/services/perrito-domitech.webp"
                            alt="DomiTech"
                            width="36"
                            height="36"
                            decoding="async"
                            className="h-8 w-8 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-9 sm:w-9"
                        />
                    </div>
                    <div className="leading-none">
                        <span className="font-brand block text-[14px] font-black uppercase tracking-[0.08em] text-white sm:text-[16px]">
                            DOMI<span className="text-[#a5abb2]">TECH</span>
                        </span>
                        <span className="mt-0.5 block text-[8.5px] font-semibold uppercase tracking-[0.2em] text-[#d9915f] sm:text-[9px]">
                            Tumbes · Perú
                        </span>
                    </div>
                </a>

                {/* NAV TABLET (md+) Y PC / TV CON PILL DESLIZANTE */}
                <nav
                    className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-white/[0.03] p-1 md:flex lg:gap-1"
                    aria-label="Menú principal"
                >
                    {links.map((link) => {
                        const isActive = activeId === link.id;
                        return (
                            <a
                                key={link.id}
                                href={link.href}
                                className={`relative rounded-full px-2.5 py-1.5 text-[12px] font-semibold tracking-[0.03em] transition-colors lg:px-4 lg:text-[13px] ${
                                    isActive
                                        ? 'text-white'
                                        : 'text-neutral-400 hover:text-white'
                                }`}
                            >
                                {isActive && (
                                    <m.span
                                        layoutId="nav-active-pill"
                                        transition={{
                                            type: 'spring',
                                            stiffness: 380,
                                            damping: 32,
                                        }}
                                        className="absolute inset-0 -z-10 rounded-full border border-[#d9915f]/40 bg-[#c17a4b]/20"
                                    />
                                )}
                                {link.name}
                            </a>
                        );
                    })}
                </nav>

                {/* CTA TABLET (md+) Y PC / TV */}
                <m.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-brand hidden shrink-0 items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.1em] text-black shadow-[0_6px_20px_rgba(255,255,255,0.12)] transition-colors hover:bg-[#e2a77c] md:inline-flex lg:px-4 lg:py-2 lg:text-[10px]"
                >
                    WhatsApp
                    <ArrowUpRight className="h-3.5 w-3.5" />
                </m.a>

                {/* BOTÓN MÓVIL (< 768px) */}
                <button
                    type="button"
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={menuOpen}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:border-[#d9915f]/50 md:hidden"
                >
                    {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {/* MENÚ MÓVIL (< 768px) */}
            <AnimatePresence>
                {menuOpen && (
                    <m.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden border-t border-white/10 bg-[#08090c]/95 backdrop-blur-xl md:hidden"
                    >
                        <nav className="flex flex-col px-5 py-3">
                            {links.map((link) => {
                                const isActive = activeId === link.id;
                                return (
                                    <a
                                        key={link.id}
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        className={`flex items-center justify-between border-b border-white/10 py-2.5 text-sm font-semibold transition-colors ${
                                            isActive ? 'text-[#e2a77c]' : 'text-neutral-200'
                                        }`}
                                    >
                                        <span>{link.name}</span>
                                        <span className="text-xs text-neutral-500">→</span>
                                    </a>
                                );
                            })}
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => setMenuOpen(false)}
                                className="font-brand mt-3 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f3c19b] to-[#c17a4b] py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-black"
                            >
                                Escribir por WhatsApp
                                <ArrowUpRight className="h-4 w-4" />
                            </a>
                        </nav>
                    </m.div>
                )}
            </AnimatePresence>
        </header>
    );
}
