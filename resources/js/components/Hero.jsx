import { m } from 'framer-motion';
import { ArrowRight, ChevronDown, MapPin, ShieldCheck, Cpu, Camera } from 'lucide-react';
import { BRAND, buildWhatsappUrl } from '../data/domitechData';

const HERO_BADGES = [
    { icon: Cpu, text: 'Arctic MX-4 & MX-6' },
    { icon: Camera, text: 'Fotos del proceso' },
    { icon: ShieldCheck, text: 'Prueba antes de entrega' },
];

export default function Hero() {
    const whatsappUrl = buildWhatsappUrl(
        `Hola DomiTech, estoy en ${BRAND.city} y quiero consultar por flasheo, mantenimiento de consola o soporte de PC.`
    );

    return (
        <section
            id="inicio"
            className="bg-tech-grid relative flex min-h-[calc(100dvh-62px)] flex-col justify-between overflow-hidden border-b border-white/10 bg-[#050608] lg:h-[calc(100dvh-70px)] lg:max-h-[940px] lg:min-h-[600px]"
        >
            {/* Iluminación ambiental GPU-friendly (sin animación pesada de blur) */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_50%_at_76%_36%,rgba(193,122,75,0.18),transparent_68%),radial-gradient(ellipse_48%_45%_at_18%_82%,rgba(255,255,255,0.045),transparent_68%)]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050608] to-transparent"
            />

            {/* CONTENIDO CENTRAL */}
            <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-4 py-5 sm:px-6 lg:grid lg:grid-cols-[1.04fr_0.96fr] lg:items-center lg:gap-12 lg:px-8">
                {/* COLUMNA IZQUIERDA */}
                <m.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center text-center lg:items-start lg:text-left"
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#c17a4b]/45 bg-[#a06037]/14 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#f3c19b] backdrop-blur-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-pulse-soft absolute inline-flex h-full w-full rounded-full bg-[#e2a77c]" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e2a77c]" />
                        </span>
                        <MapPin className="h-3 w-3" />
                        Taller técnico · Tumbes, Perú
                    </span>

                    <h1 className="font-brand mt-3.5 text-[clamp(28px,7vw,60px)] font-black uppercase leading-[0.94] tracking-[-0.03em] text-white lg:mt-5">
                        Consolas y PC
                        <span className="text-copper mt-1 block">
                            como nuevas.
                        </span>
                    </h1>

                    <p className="mt-3 max-w-[490px] text-[14.5px] leading-snug text-neutral-300 sm:text-[16.5px] lg:mt-4 lg:leading-relaxed">
                        Flasheo y mantenimiento de{' '}
                        <strong className="text-white">PS2, PS3 y PS4</strong>. Limpieza
                        profunda, mejoras de{' '}
                        <strong className="text-white">PC y laptops</strong>, y activación de{' '}
                        <strong className="text-white">Office</strong> con total transparencia.
                    </p>

                    {/* IMAGEN EN MÓVIL */}
                    <div className="copper-ring mt-4 w-full max-w-[340px] overflow-hidden rounded-2xl bg-[#0c0d10] sm:max-w-[400px] lg:hidden">
                        <img
                            src="/images/services/perrito-reparando-consolas.webp"
                            alt="Perrito DomiTech reparando consolas PS2, PS3 y PS4"
                            fetchPriority="high"
                            decoding="async"
                            className="aspect-[16/10] w-full object-cover object-center"
                        />
                    </div>

                    {/* BOTONES DE ACCIÓN */}
                    <div className="mt-5 flex w-full max-w-[340px] items-center justify-center gap-2.5 sm:max-w-[400px] lg:mt-7 lg:w-auto lg:max-w-none lg:justify-start">
                        <m.a
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-brand group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-white via-white to-[#f3e6dc] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black shadow-[0_12px_32px_rgba(217,145,95,0.22)] transition-all hover:from-[#f3c19b] hover:via-[#e2a77c] hover:to-[#c17a4b] lg:flex-none lg:px-7 lg:py-3.5 lg:text-[11px]"
                        >
                            Solicitar servicio
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </m.a>

                        <m.a
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            href="#planes"
                            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-semibold text-neutral-200 backdrop-blur-sm transition-colors hover:border-[#d9915f]/60 hover:bg-white/[0.08] hover:text-white lg:px-6 lg:py-3.5 lg:text-[13.5px]"
                        >
                            Ver precios
                        </m.a>
                    </div>

                    {/* MICRO-DESTACADOS DE CONFIANZA */}
                    <div className="mt-5 hidden flex-wrap items-center gap-2.5 lg:flex">
                        {HERO_BADGES.map(({ icon: Icon, text }) => (
                            <span
                                key={text}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[12px] font-medium text-neutral-300"
                            >
                                <Icon className="h-3.5 w-3.5 text-[#d9915f]" />
                                {text}
                            </span>
                        ))}
                    </div>
                </m.div>

                {/* COLUMNA DERECHA (PC) */}
                <m.div
                    initial={{ opacity: 0, scale: 0.96, y: 14 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="hidden lg:block"
                >
                    <div className="copper-ring group relative overflow-hidden rounded-3xl bg-[#0c0d10]">
                        <img
                            src="/images/services/perrito-reparando-consolas.webp"
                            alt="Perrito DomiTech reparando consolas PlayStation PS2, PS3 y PS4"
                            fetchPriority="high"
                            decoding="async"
                            className="aspect-[4/3] max-h-[58vh] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
                        <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/60 px-4 py-2.5 backdrop-blur-md">
                            <div>
                                <span className="font-brand block text-[10px] font-bold uppercase tracking-[0.16em] text-[#f3c19b]">
                                    Taller DomiTech · Tumbes
                                </span>
                                <span className="text-[12px] text-neutral-300">
                                    Limpieza, pasta térmica y flasheo profesional
                                </span>
                            </div>
                            <span className="font-brand shrink-0 rounded-lg border border-[#d9915f]/40 bg-[#c17a4b]/20 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#f3c19b]">
                                PS2 · PS3 · PS4 · PC
                            </span>
                        </div>
                    </div>
                </m.div>
            </div>

            {/* INDICADOR ANIMADO DE DESLIZAR */}
            <div className="relative z-10 pb-3 pt-1 text-center lg:pb-5">
                <a
                    href="#servicios"
                    aria-label="Deslizar hacia abajo para ver servicios"
                    className="group inline-flex flex-col items-center gap-1 text-neutral-400 transition-colors hover:text-white"
                >
                    <span className="font-brand text-[9px] font-bold uppercase tracking-[0.24em]">
                        Explorar servicios
                    </span>

                    <span className="hidden h-6 w-4 items-start justify-center rounded-full border border-white/30 p-1 lg:flex">
                        <span className="animate-wheel-drop h-1.5 w-1 rounded-full bg-[#e2a77c]" />
                    </span>

                    <ChevronDown className="animate-scroll-cue h-4 w-4 text-[#e2a77c]" />
                </a>
            </div>
        </section>
    );
}
