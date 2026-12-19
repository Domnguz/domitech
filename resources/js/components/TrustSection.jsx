import { Camera, ShieldCheck, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import { TRUST_ITEMS } from '../data/domitechData';

const ICONS = {
    camera: Camera,
    shield: ShieldCheck,
    mappin: MapPin,
};

export default function TrustSection() {
    return (
        <section
            id="confianza"
            className="domi-section bg-light-dots relative flex flex-col justify-center overflow-hidden bg-[#dfdfd9] py-5 text-[#111] sm:py-8 md:py-10"
        >
            <div className="domi-container">
                {/* FILA SUPERIOR: COMPROMISO + MASCOTA EN TODAS LAS PANTALLAS */}
                <div className="grid grid-cols-[1.22fr_0.78fr] items-center gap-3 sm:gap-6 md:grid-cols-[1.15fr_0.85fr] lg:gap-12">
                    <Reveal variant="left">
                        <p className="font-brand text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#8c522d] sm:text-[10px]">
                            Compromiso DomiTech
                        </p>

                        <h2 className="font-brand mt-1.5 text-[clamp(21px,min(5.2vw,4.4dvh),48px)] font-black uppercase leading-[0.94] tracking-[-0.03em] text-[#111] sm:mt-2">
                            Tu confianza
                            <span className="mt-0.5 block text-[#5c6166] sm:mt-1">
                                es lo primero.
                            </span>
                        </h2>

                        <p className="mt-2 max-w-[520px] text-[clamp(12.5px,min(3.3vw,2dvh),16.5px)] leading-snug text-[#444] sm:mt-3 sm:leading-relaxed">
                            Cuidamos tu consola, PC o laptop con total transparencia en{' '}
                            <strong className="text-[#111]">Tumbes</strong>. Te mostramos en
                            fotos lo que encontramos y tú siempre decides antes de cualquier cambio.
                        </p>
                    </Reveal>

                    <Reveal variant="scale" delay={90} className="flex justify-center sm:justify-end">
                        <div className="relative flex items-center justify-center">
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute h-[130px] w-[130px] rounded-full bg-[radial-gradient(circle,rgba(193,122,75,0.28),transparent_70%)] sm:h-[210px] sm:w-[210px] lg:h-[280px] lg:w-[280px]"
                            />
                            <img
                                src="/images/services/perrito-domitech.webp"
                                alt="Mascota oficial DomiTech"
                                loading="lazy"
                                decoding="async"
                                className="relative z-10 h-auto w-[108px] object-contain drop-shadow-[0_14px_22px_rgba(0,0,0,0.24)] transition-transform duration-500 hover:scale-[1.03] sm:w-[175px] md:w-[205px] lg:w-[245px]"
                            />
                        </div>
                    </Reveal>
                </div>

                {/* 3 PILARES COMPACTOS EN MÓVIL Y EN 3 COLUMNAS DESDE SM/TABLET */}
                <div className="mt-4 grid gap-2.5 sm:mt-6 sm:grid-cols-3 sm:gap-3.5 md:mt-8 md:gap-5 lg:mt-10">
                    {TRUST_ITEMS.map((item, idx) => {
                        const Icon = ICONS[item.icon] ?? ShieldCheck;
                        return (
                            <Reveal
                                key={item.number}
                                as="article"
                                variant="up"
                                delay={idx * 80}
                                className="group flex items-start gap-3 rounded-2xl border border-black/10 bg-white/85 p-3 shadow-[0_10px_28px_rgba(0,0,0,0.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#a06037]/45 hover:bg-white sm:block sm:p-4 md:p-5 lg:p-6"
                            >
                                <div className="flex shrink-0 items-center justify-between sm:w-full">
                                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#111316] text-[#e2a77c] transition-colors group-hover:bg-[#a06037] group-hover:text-white sm:h-9 sm:w-9 md:h-10 md:w-10">
                                        <Icon className="h-4 w-4 md:h-5 md:w-5" />
                                    </span>
                                    <span className="font-brand hidden text-[10.5px] font-bold tracking-[0.15em] text-[#a06037] sm:inline">
                                        {item.number}
                                    </span>
                                </div>
                                <div className="min-w-0 sm:mt-3 md:mt-4">
                                    <div className="flex items-center justify-between gap-2">
                                        <h3 className="font-brand text-[13px] font-black uppercase text-[#111] sm:text-[14px] md:text-[15px] lg:text-[16px]">
                                            {item.title}
                                        </h3>
                                        <span className="font-brand text-[9.5px] font-bold text-[#a06037] sm:hidden">
                                            {item.number}
                                        </span>
                                    </div>
                                    <p className="mt-0.5 text-[12px] leading-snug text-[#4c4c4c] sm:mt-1 sm:text-[13px] md:text-[13.5px] lg:text-[14px]">
                                        {item.text}
                                    </p>
                                </div>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
