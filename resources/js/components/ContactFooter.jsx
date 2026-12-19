import {
    MapPin,
    Phone,
    ArrowUpRight,
    Gamepad2,
    Wrench,
    Laptop,
    MonitorCheck,
} from 'lucide-react';
import Reveal from './Reveal';
import { BRAND, QUICK_TOPICS, buildWhatsappUrl } from '../data/domitechData';

const TOPIC_ICONS = {
    gamepad: Gamepad2,
    wrench: Wrench,
    laptop: Laptop,
    monitor: MonitorCheck,
};

export default function ContactFooter() {
    return (
        <footer
            id="contacto"
            className="domi-section bg-tech-grid relative flex flex-col justify-between overflow-hidden border-t border-white/10 bg-[#050608] py-5 text-white sm:py-8 md:py-10"
        >
            {/* Luz ambiental cálida */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_42%_at_25%_35%,rgba(193,122,75,0.14),transparent_68%)]"
            />

            <div className="domi-container relative z-10 flex flex-1 flex-col justify-center">
                <div className="grid gap-4 sm:gap-6 md:grid-cols-[0.92fr_1.08fr] md:items-center md:gap-8 lg:gap-12">
                    {/* IZQUIERDA: LLAMADO A LA ACCIÓN + REDES */}
                    <Reveal variant="up">
                        <p className="font-brand text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#d9915f] sm:text-[10px]">
                            Contacto directo · {BRAND.city}
                        </p>
                        <h2 className="font-brand mt-1.5 text-[clamp(22px,min(5.2vw,4.3dvh),46px)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-white sm:mt-2">
                            Escríbenos y{' '}
                            <span className="text-copper">cotiza rápido.</span>
                        </h2>
                        <p className="mt-2 max-w-[460px] text-[13px] leading-snug text-neutral-300 sm:mt-3 sm:text-[14.5px] sm:leading-relaxed">
                            Elige el servicio que necesitas y se abrirá tu consulta lista por WhatsApp sin rodeos.
                        </p>

                        <div className="mt-3 flex flex-wrap gap-2 text-[11px] text-neutral-200 sm:mt-5 sm:gap-2.5 sm:text-xs">
                            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-2.5 py-1.5 sm:px-3.5 sm:py-2">
                                <MapPin className="h-3.5 w-3.5 text-[#d9915f]" />
                                {BRAND.city}
                            </span>
                            <a
                                href={buildWhatsappUrl(
                                    `Hola DomiTech, estoy en ${BRAND.city} y quiero consultar por sus servicios.`
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-2.5 py-1.5 transition-colors hover:border-[#d9915f]/60 hover:text-white sm:px-3.5 sm:py-2"
                            >
                                <Phone className="h-3.5 w-3.5 text-[#d9915f]" />
                                {BRAND.phoneDisplay}
                            </a>
                        </div>

                        {/* REDES SOCIALES OFICIALES */}
                        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] sm:mt-3 sm:gap-2.5 sm:text-xs">
                            <a
                                href={BRAND.tiktokUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#0e1015] px-2.5 py-1.5 font-semibold text-neutral-200 transition-all hover:-translate-y-0.5 hover:border-[#25F4EE]/55 hover:text-white sm:px-3.5 sm:py-2"
                            >
                                <svg
                                    width="13"
                                    height="13"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    aria-hidden="true"
                                    className="text-[#25F4EE]"
                                >
                                    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
                                </svg>
                                TikTok: {BRAND.tiktokHandle}
                            </a>

                            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#0e1015] px-2.5 py-1.5 font-semibold text-neutral-200 sm:px-3.5 sm:py-2">
                                <svg
                                    width="13"
                                    height="13"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    aria-hidden="true"
                                    className="text-[#3b93ff]"
                                >
                                    <path d="M14.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.54-1.5H17.7V3.6c-.29-.04-1.28-.12-2.44-.12-2.41 0-4.06 1.47-4.06 4.18v2.24H8.5V13h2.7v8h3.3Z" />
                                </svg>
                                Facebook: {BRAND.facebookName}
                            </span>
                        </div>
                    </Reveal>

                    {/* DERECHA: 4 BOTONES RÁPIDOS (2x2 EN MÓVIL, TABLET Y PC PARA NO ALARGAR LA PANTALLA) */}
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                        {QUICK_TOPICS.map((topic, idx) => {
                            const Icon = TOPIC_ICONS[topic.icon] ?? Gamepad2;
                            return (
                                <Reveal key={topic.id} variant="up" delay={idx * 65}>
                                    <a
                                        href={buildWhatsappUrl(topic.message)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex h-full flex-col justify-between gap-2 rounded-xl border border-white/12 bg-[#0e1014]/90 p-3 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#d9915f]/70 hover:bg-[#171310] hover:shadow-[0_14px_30px_rgba(0,0,0,0.45)] sm:gap-3 sm:rounded-2xl sm:p-4"
                                    >
                                        <div className="flex items-center justify-between gap-1.5">
                                            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#e2a77c] transition-colors group-hover:border-[#d9915f]/40 group-hover:bg-[#c17a4b]/20 sm:h-9 sm:w-9 sm:rounded-xl">
                                                <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                                            </span>
                                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#d9915f] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
                                        </div>
                                        <div>
                                            <span className="font-brand block text-[10px] font-bold uppercase leading-tight tracking-[0.03em] text-white sm:text-[11.5px]">
                                                {topic.label}
                                            </span>
                                            {topic.sub && (
                                                <span className="mt-0.5 block text-[11px] leading-tight text-neutral-400 sm:text-[12.5px]">
                                                    {topic.sub}
                                                </span>
                                            )}
                                        </div>
                                    </a>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* COPYRIGHT MÍNIMO */}
            <div className="domi-container relative z-10 mt-4 border-t border-white/10 pt-3 text-center text-[10.5px] text-neutral-500 sm:mt-6 sm:flex sm:items-center sm:justify-between sm:pt-4 sm:text-[11.5px]">
                <span>© {new Date().getFullYear()} DomiTech · Tumbes, Perú</span>
                <span className="mt-0.5 block sm:mt-0">
                    Flasheo PS2 · PS3 · PS4 · Mantenimiento · PC, Laptop y Office
                </span>
            </div>
        </footer>
    );
}
