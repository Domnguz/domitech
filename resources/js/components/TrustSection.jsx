import Reveal from './Reveal';
import { TRUST_ITEMS } from '../data/domitechData';

export default function TrustSection() {
    return (
        <section
            id="confianza"
            className="flex min-h-[100dvh] flex-col justify-center bg-[#d5d6d3] py-10 text-[#111] lg:py-16"
        >
            <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
                {/* FILA SUPERIOR: COMPROMISO + MASCOTA PERRITO DOMITECH */}
                <div className="grid grid-cols-[1.15fr_0.85fr] items-center gap-4 lg:gap-12">
                    <Reveal variant="left">
                        <p className="font-brand text-[10px] font-bold uppercase tracking-[0.24em] text-[#8c522d]">
                            Compromiso DomiTech
                        </p>

                        <h2 className="font-brand mt-2 text-[clamp(24px,6vw,48px)] font-black uppercase leading-[0.94] tracking-[-0.03em] text-[#111]">
                            Tu confianza
                            <span className="block text-[#63686c]">
                                es lo primero.
                            </span>
                        </h2>

                        <p className="mt-3 max-w-[500px] text-[13.5px] leading-snug text-[#444] sm:text-[16px] sm:leading-relaxed">
                            Cuidamos tu consola, PC o laptop con total transparencia en{' '}
                            <strong className="text-[#111]">Tumbes</strong>. Te mostramos lo que
                            encontramos y tú siempre decides.
                        </p>
                    </Reveal>

                    <Reveal variant="scale" delay={100} className="flex justify-center lg:justify-end">
                        <img
                            src="/images/services/perrito-domitech.png"
                            alt="Mascota oficial DomiTech"
                            className="h-auto w-[140px] object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.22)] sm:w-[200px] lg:w-[260px]"
                        />
                    </Reveal>
                </div>

                {/* 3 PILARES COMPACTOS CON APARICIÓN ESCALONADA */}
                <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:mt-10 lg:gap-5">
                    {TRUST_ITEMS.map((item, idx) => (
                        <Reveal
                            key={item.number}
                            as="article"
                            variant="up"
                            delay={idx * 90}
                            className="rounded-xl border border-black/15 bg-[#ecece9] p-4 transition-transform duration-300 hover:-translate-y-0.5 sm:p-5"
                        >
                            <span className="font-brand text-[11px] font-bold text-[#a06037]">
                                {item.number}
                            </span>
                            <h3 className="font-brand mt-1.5 text-[14px] font-black uppercase text-[#111] sm:text-[16px]">
                                {item.title}
                            </h3>
                            <p className="mt-1 text-[13px] leading-snug text-[#4c4c4c] sm:text-[14px]">
                                {item.text}
                            </p>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
