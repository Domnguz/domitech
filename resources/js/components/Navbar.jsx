import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND, buildWhatsappUrl } from '../data/domitechData';

const links = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Planes', href: '#planes' },
    { name: 'Confianza', href: '#confianza' },
    { name: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const whatsappUrl = buildWhatsappUrl(
        `Hola DomiTech, estoy en ${BRAND.city} y quiero consultar por sus servicios.`
    );

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#060606]/90 backdrop-blur-md">
            <div className="mx-auto flex h-[60px] max-w-[1320px] items-center justify-between px-4 sm:px-6 lg:h-[68px] lg:px-8">
                {/* LOGO */}
                <a href="#inicio" className="flex items-center gap-2.5">
                    <img
                        src="/images/services/perrito-domitech.png"
                        alt="DomiTech"
                        className="h-9 w-9 rounded-lg border border-white/15 bg-[#121417] object-contain p-0.5"
                    />
                    <div className="leading-none">
                        <span className="font-brand block text-[16px] font-black uppercase tracking-[0.08em] text-white sm:text-[17px]">
                            DOMI<span className="text-[#9fa5ab]">TECH</span>
                        </span>
                        <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.22em] text-[#d9915f]">
                            Tumbes · Perú
                        </span>
                    </div>
                </a>

                {/* NAV PC */}
                <nav className="hidden items-center gap-7 lg:flex" aria-label="Menú principal">
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-[13px] font-semibold tracking-[0.04em] text-neutral-300 transition-colors hover:text-white"
                        >
                            {link.name}
                        </a>
                    ))}
                </nav>

                {/* CTA PC */}
                <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-brand hidden items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-black transition-colors hover:bg-[#e2a77c] lg:inline-flex"
                >
                    WhatsApp
                    <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                {/* BOTÓN MÓVIL */}
                <button
                    type="button"
                    onClick={() => setMenuOpen((v) => !v)}
                    aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
                    aria-expanded={menuOpen}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white lg:hidden"
                >
                    {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </button>
            </div>

            {/* MENÚ MÓVIL LIGERO */}
            {menuOpen && (
                <div className="border-t border-white/10 bg-[#080808] px-5 py-4 lg:hidden">
                    <nav className="flex flex-col">
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="flex items-center justify-between border-b border-white/10 py-3 text-sm font-semibold text-neutral-200"
                            >
                                <span>{link.name}</span>
                                <span className="text-xs text-neutral-500">→</span>
                            </a>
                        ))}
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setMenuOpen(false)}
                            className="font-brand mt-4 flex items-center justify-center gap-2 rounded-full bg-white py-3 text-[11px] font-bold uppercase tracking-[0.1em] text-black"
                        >
                            Escribir por WhatsApp
                            <ArrowUpRight className="h-4 w-4" />
                        </a>
                    </nav>
                </div>
            )}
        </header>
    );
}
