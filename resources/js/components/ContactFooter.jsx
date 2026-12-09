import { MapPin, Phone, ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { BRAND, QUICK_TOPICS, buildWhatsappUrl } from '../data/domitechData';

export default function ContactFooter() {
    return (
        <footer
            id="contacto"
            className="flex min-h-[100dvh] flex-col justify-between border-t border-white/10 bg-[#050505] py-10 text-white lg:min-h-[75dvh] lg:py-16"
        >
            <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8">
                <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-12">
                    {/* IZQUIERDA: LLAMADO A LA ACCIÓN */}
                    <Reveal variant="up">
                        <p className="font-brand text-[10px] font-bold uppercase tracking-[0.24em] text-[#d9915f]">
                            Contacto directo · {BRAND.city}
                        </p>
                        <h2 className="font-brand mt-2 text-[clamp(26px,6vw,46px)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-white">
                            Escríbenos y{' '}
                            <span className="text-copper">cotiza rápido.</span>
                        </h2>
                        <p className="mt-3 max-w-[460px] text-[14px] leading-relaxed text-neutral-300 sm:text-[15px]">
                            Toca el servicio que necesitas y se abrirá tu consulta lista por WhatsApp.
                        </p>

                        <div className="mt-5 flex flex-wrap gap-3 text-xs text-neutral-300">
                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
                                <MapPin className="h-3.5 w-3.5 text-[#d9915f]" />
                                {BRAND.city}
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
                                <Phone className="h-3.5 w-3.5 text-[#d9915f]" />
                                {BRAND.phoneDisplay}
                            </span>
                        </div>
                    </Reveal>

                    {/* DERECHA: 4 BOTONES RÁPIDOS DIRECTOS A WHATSAPP */}
                    <div className="grid gap-2.5 sm:grid-cols-2">
                        {QUICK_TOPICS.map((topic, idx) => (
                            <Reveal key={topic.id} variant="up" delay={idx * 75}>
                                <a
                                    href={buildWhatsappUrl(topic.message)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-[#0e1013] px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c17a4b] hover:bg-[#171412]"
                                >
                                    <span className="font-brand text-[11px] font-bold uppercase tracking-[0.05em] text-white">
                                        {topic.label}
                                    </span>
                                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#d9915f] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                </a>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>

            {/* COPYRIGHT MÍNIMO */}
            <div className="mx-auto mt-8 w-full max-w-[1320px] border-t border-white/10 px-4 pt-5 text-center text-[11px] text-neutral-500 sm:flex sm:items-center sm:justify-between sm:px-6 lg:px-8">
                <span>© {new Date().getFullYear()} DomiTech · Tumbes, Perú</span>
                <span className="mt-1 block sm:mt-0">
                    Flasheo PS2 · PS3 · PS4 · Mantenimiento · PC, Laptop y Office
                </span>
            </div>
        </footer>
    );
}
