import { ArrowRight, ChevronDown, MapPin } from 'lucide-react';
import { BRAND, buildWhatsappUrl } from '../data/domitechData';

export default function Hero() {
    const whatsappUrl = buildWhatsappUrl(
        `Hola DomiTech, estoy en ${BRAND.city} y quiero consultar por flasheo, mantenimiento de consola o soporte de PC.`
    );

    return (
        <section
            id="inicio"
            className="relative flex h-[calc(100dvh-60px)] min-h-[540px] max-h-[940px] flex-col justify-between overflow-hidden border-b border-white/10 bg-[#050505] lg:h-[calc(100dvh-68px)]"
        >
            {/* Luz ambiental estática (sin carga de CPU) */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 top-1/4 h-[340px] w-[340px] rounded-full bg-[#a06037]/15 blur-[110px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 bottom-12 h-[280px] w-[280px] rounded-full bg-white/[0.035] blur-[100px]"
            />

            {/* CONTENIDO CENTRAL QUE CABE EXACTO EN 1 PANTALLA */}
            <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-4 py-3 sm:px-6 lg:grid lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-12 lg:px-8">
                {/* TEXTO */}
                <div className="animate-fade-up flex flex-col items-center text-center lg:items-start lg:text-left">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c17a4b]/40 bg-[#a06037]/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e2a77c]">
                        <MapPin className="h-3 w-3" />
                        Tumbes, Perú
                    </span>

                    <h1 className="font-brand mt-3 text-[clamp(28px,7.2vw,58px)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-white lg:mt-4">
                        Consolas y PC
                        <span className="text-copper mt-1 block">
                            como nuevas.
                        </span>
                    </h1>

                    <p className="mt-2.5 max-w-[460px] text-[14px] leading-snug text-neutral-300 sm:text-[16px] lg:mt-4 lg:leading-relaxed">
                        Flasheo y mantenimiento de <strong className="text-white">PS2, PS3 y PS4</strong>.
                        Limpieza, mejoras, optimización de <strong className="text-white">PC y laptops</strong>, y activación de <strong className="text-white">Office</strong>.
                    </p>

                    {/* IMAGEN EN ANDROID / MÓVIL (INTEGRADA EN LA MISMA PANTALLA) */}
                    <div className="mt-4 w-full max-w-[330px] overflow-hidden rounded-2xl border border-white/15 bg-[#0c0d10] shadow-[0_18px_45px_rgba(0,0,0,0.7)] sm:max-w-[380px] lg:hidden">
                        <img
                            src="/images/services/perrito-reparando-consolas.jpg"
                            alt="Perrito DomiTech reparando consolas PS2, PS3 y PS4"
                            className="aspect-[16/10] w-full object-cover object-center"
                        />
                    </div>

                    {/* BOTONES */}
                    <div className="mt-4 flex w-full max-w-[330px] items-center justify-center gap-2.5 sm:max-w-[380px] lg:mt-7 lg:w-auto lg:max-w-none lg:justify-start">
                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-brand group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-[10px] font-bold uppercase tracking-[0.1em] text-black transition-colors hover:bg-[#e2a77c] lg:flex-none lg:px-7 lg:py-3.5 lg:text-[11px]"
                        >
                            Solicitar servicio
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </a>

                        <a
                            href="#servicios"
                            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.04] px-4 py-3 text-xs font-semibold text-neutral-200 transition-colors hover:border-white/35 hover:text-white lg:px-6 lg:py-3.5 lg:text-[13px]"
                        >
                            Ver servicios
                        </a>
                    </div>
                </div>

                {/* IMAGEN EN PC (DERECHA, LIMPIA Y PROTAGONISTA) */}
                <div className="hidden lg:block">
                    <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0c0d10] shadow-[0_28px_80px_rgba(0,0,0,0.8)]">
                        <img
                            src="/images/services/perrito-reparando-consolas.jpg"
                            alt="Perrito DomiTech reparando consolas PlayStation PS2, PS3 y PS4"
                            className="aspect-[4/3] max-h-[58vh] w-full object-cover object-center"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 to-transparent" />
                        <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-xs">
                            <span className="font-brand text-[10px] font-bold uppercase tracking-[0.16em] text-[#e2a77c]">
                                Taller DomiTech · Tumbes
                            </span>
                            <span className="text-neutral-300">PS2 · PS3 · PS4 · PC</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* INDICADOR ANIMADO DE DESLIZAR HACIA ABAJO (PC Y ANDROID) */}
            <div className="relative z-10 pb-3 pt-1 text-center lg:pb-5">
                <a
                    href="#servicios"
                    aria-label="Deslizar hacia abajo para ver servicios"
                    className="group inline-flex flex-col items-center gap-1 text-neutral-400 transition-colors hover:text-white"
                >
                    <span className="font-brand text-[9px] font-bold uppercase tracking-[0.24em]">
                        Desliza hacia abajo
                    </span>

                    {/* Rueda de mouse sutil en PC */}
                    <span className="hidden h-6 w-4 items-start justify-center rounded-full border border-white/30 p-1 lg:flex">
                        <span className="animate-wheel-drop h-1.5 w-1 rounded-full bg-[#e2a77c]" />
                    </span>

                    {/* Flecha animada visible en Android y PC */}
                    <ChevronDown className="animate-scroll-cue h-4 w-4 text-[#e2a77c]" />
                </a>
            </div>
        </section>
    );
}
