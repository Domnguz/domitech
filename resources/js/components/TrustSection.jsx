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
            className="bg-light-dots relative flex flex-col justify-center overflow-hidden bg-[#dfdfd9] py-14 text-[#111] lg:min-h-[700px] lg:py-24"
        >
            <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
                {/* FILA SUPERIOR: COMPROMISO + MASCOTA PERRITO DOMITECH */}
                <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-[1.15fr_0.85fr] lg:gap-12">
                    <Reveal variant="left">
                        <p className="font-brand text-[10px] font-bold uppercase tracking-[0.24em] text-[#8c522d]">
                            Compromiso DomiTech
                        </p>

                        <h2 className="font-brand mt-2 text-[clamp(26px,6vw,50px)] font-black uppercase leading-[0.94] tracking-[-0.03em] text-[#111]">
                            Tu confianza
                            <span className="mt-1 block text-[#5c6166]">
                                es lo primero.
                            </span>
                        </h2>

                        <p className="mt-3.5 max-w-[520px] text-[14.5px] leading-snug text-[#444] sm:text-[16.5px] sm:leading-relaxed">
                            Cuidamos tu consola, PC o laptop con total transparencia en{' '}
                            <strong className="text-[#111]">Tumbes</strong>. Te mostramos en
                            fotos lo que encontramos y tú siempre decides antes de cualquier cambio.
                        </p>
                    </Reveal>

                    <Reveal variant="scale" delay={100} className="flex justify-center sm:justify-end">
                        <div className="relative flex items-center justify-center">
                            {/* Halo cálido sutil detrás de la mascota */}
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute h-[210px] w-[210px] rounded-full bg-[radial-gradient(circle,rgba(193,122,75,0.28),transparent_70%)] sm:h-[260px] sm:w-[260px] lg:h-[310px] lg:w-[310px]"
                            />
                            <img
                                src="/images/services/perrito-domitech.webp"
                                alt="Mascota oficial DomiTech"
                                loading="lazy"
                                decoding="async"
                                className="relative z-10 h-auto w-[165px] object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.24)] transition-transform duration-500 hover:scale-[1.03] sm:w-[210px] lg:w-[265px]"
                            />
                        </div>
                    </Reveal>
                </div>

                {/* 3 PILARES ELEVADOS CON ÍCONOS */}
                <div className="mt-8 grid gap-4 sm:grid-cols-3 lg:mt-12 lg:gap-6">
                    {TRUST_ITEMS.map((item, idx) => {
                        const Icon = ICONS[item.icon] ?? ShieldCheck;
                        return (
                            <Reveal
                                key={item.number}
                                as="article"
                                variant="up"
                                delay={idx * 90}
                                className="group rounded-2xl border border-black/10 bg-white/80 p-5 shadow-[0_12px_32px_rgba(0,0,0,0.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#a06037]/45 hover:bg-white sm:p-6"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111316] text-[#e2a77c] transition-colors group-hover:bg-[#a06037] group-hover:text-white">
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    <span className="font-brand text-[11px] font-bold tracking-[0.15em] text-[#a06037]">
                                        {item.number}
                                    </span>
                                </div>
                                <h3 className="font-brand mt-4 text-[14.5px] font-black uppercase text-[#111] sm:text-[16px]">
                                    {item.title}
                                </h3>
                                <p className="mt-1.5 text-[13.5px] leading-snug text-[#4c4c4c] sm:text-[14.5px]">
                                    {item.text}
                                </p>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
