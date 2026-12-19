import { useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Check, ArrowUpRight, Thermometer, Sparkles } from 'lucide-react';
import Reveal from './Reveal';
import { PLANS, buildWhatsappUrl } from '../data/domitechData';

export default function ServicePlans() {
    const [mobilePlanId, setMobilePlanId] = useState('plus');
    const activeMobilePlan =
        PLANS.find((p) => p.id === mobilePlanId) ?? PLANS[1];

    const customQuoteUrl = buildWhatsappUrl(
        'Hola DomiTech, quiero cotizar flasheo (PS2/PS3/PS4) o mantenimiento/optimización de PC y Office en Tumbes.'
    );

    return (
        <section
            id="planes"
            className="domi-section bg-tech-grid relative flex flex-col justify-center overflow-hidden border-y border-white/10 bg-[#07080b] py-3.5 text-white sm:py-5 md:py-6 lg:py-7"
        >
            {/* Luz ambiental focalizada */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_46%_at_68%_50%,rgba(193,122,75,0.16),transparent_68%)]"
            />

            <div className="domi-container relative z-10">
                {/* CABECERA */}
                <Reveal
                    variant="up"
                    className="mx-auto flex max-w-[980px] flex-col gap-1 sm:gap-2 md:flex-row md:items-end md:justify-between"
                >
                    <div>
                        <p className="font-brand text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#d9915f] sm:text-[10px]">
                            Planes de mantenimiento · Consolas
                        </p>
                        <h2 className="font-brand mt-1 text-[clamp(21px,min(5vw,4dvh),42px)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-white">
                            Precios claros
                        </h2>
                    </div>
                    <p className="max-w-[400px] text-[12.5px] text-neutral-400 sm:text-[13.5px] md:text-right lg:text-[14px]">
                        Para flasheo PS2/PS3/PS4, PC, laptops u Office te damos el precio exacto por WhatsApp.
                    </p>
                </Reveal>

                {/* MÓVIL (< 768px): SELECTOR COMPACTO DE 2 PLANES */}
                <Reveal variant="up" delay={60} className="mt-3 md:hidden">
                    <div
                        role="tablist"
                        aria-label="Seleccionar plan"
                        className="grid grid-cols-2 gap-1 rounded-xl border border-white/10 bg-[#101216] p-1 sm:rounded-2xl sm:p-1.5"
                    >
                        {PLANS.map((plan) => {
                            const active = plan.id === activeMobilePlan.id;
                            return (
                                <button
                                    key={plan.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setMobilePlanId(plan.id)}
                                    className={`relative rounded-lg py-1.5 text-center transition-colors sm:rounded-xl sm:py-2 ${
                                        active
                                            ? 'text-black'
                                            : 'text-neutral-300 hover:bg-white/5'
                                    }`}
                                >
                                    {active && (
                                        <m.span
                                            layoutId="mobile-plan-pill"
                                            transition={{
                                                type: 'spring',
                                                stiffness: 400,
                                                damping: 32,
                                            }}
                                            className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#f3c19b] to-[#c17a4b] sm:rounded-xl"
                                        />
                                    )}
                                    <span className="font-brand relative z-10 block text-[9.5px] font-bold uppercase sm:text-[10px]">
                                        {plan.name} · {plan.price}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <AnimatePresence mode="wait">
                        <m.div
                            key={activeMobilePlan.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.2, ease: 'easeOut' }}
                            className="mt-2.5"
                        >
                            <PlanCard plan={activeMobilePlan} />
                        </m.div>
                    </AnimatePresence>
                </Reveal>

                {/* TABLET (md: 768px+), PC Y TV: 2 COLUMNAS LADO A LADO */}
                <div className="mx-auto mt-4 hidden max-w-[980px] gap-4 md:grid md:grid-cols-2 lg:mt-5 lg:gap-5">
                    {PLANS.map((plan, idx) => (
                        <Reveal key={plan.id} variant="up" delay={idx * 90} className="h-full">
                            <PlanCard plan={plan} />
                        </Reveal>
                    ))}
                </div>

                {/* BARRA COMPACTA PARA FLASHEO / PC / OFFICE */}
                <Reveal
                    variant="up"
                    delay={140}
                    className="mx-auto mt-3 flex max-w-[980px] flex-col items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-3.5 py-2.5 text-center backdrop-blur-sm sm:flex-row sm:rounded-2xl sm:px-5 sm:py-2.5 sm:text-left lg:mt-4"
                >
                    <span className="text-[12px] text-neutral-300 sm:text-[13px] lg:text-[13.5px]">
                        ¿Buscas <strong className="text-white">flasheo PS2/PS3/PS4</strong>,{' '}
                        <strong className="text-white">limpieza/mejora de PC</strong> o{' '}
                        <strong className="text-white">activación de Office</strong>?
                    </span>
                    <a
                        href={customQuoteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-brand inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#d9915f]/40 bg-[#c17a4b]/15 px-3.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#f3c19b] transition-colors hover:bg-[#c17a4b] hover:text-black sm:py-1.5 sm:text-[10px]"
                    >
                        Cotizar ahora
                        <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                </Reveal>
            </div>
        </section>
    );
}

function PlanCard({ plan }) {
    return (
        <article
            className={`relative flex h-full flex-col overflow-hidden rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-5 lg:p-5 ${
                plan.featured
                    ? 'copper-ring border-[#d9915f]/60 bg-gradient-to-b from-[#171310] via-[#111317] to-[#0d0f13]'
                    : 'border-white/12 bg-[#0d0f13]/95 hover:border-white/25'
            }`}
        >
            {plan.featured && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#f3c19b] to-transparent"
                />
            )}

            <div className="flex items-center justify-between gap-2">
                <span
                    className={`font-brand inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] sm:px-3 sm:py-1 sm:text-[9.5px] ${
                        plan.featured
                            ? 'border border-[#d9915f]/50 bg-[#c17a4b]/20 text-[#f3c19b]'
                            : 'border border-white/12 bg-white/[0.04] text-[#d9915f]'
                    }`}
                >
                    {plan.featured && <Sparkles className="h-3 w-3" />}
                    {plan.tag}
                </span>
                <span className="font-brand text-[24px] font-black text-white sm:text-[28px] lg:text-[32px]">
                    {plan.price}
                </span>
            </div>

            <h3 className="font-brand mt-2 text-[17px] font-black uppercase text-white sm:text-[20px] lg:text-[23px]">
                Plan {plan.name}
            </h3>

            <p className="mt-1 text-[12.5px] leading-snug text-neutral-400 sm:text-[13.5px]">
                {plan.summary}
            </p>

            {plan.pasteName && (
                <div
                    className={`mt-2.5 rounded-xl border px-3 py-2 sm:mt-3 sm:rounded-2xl sm:px-3.5 sm:py-2.5 ${
                        plan.featured
                            ? 'border-[#d9915f]/45 bg-[#c17a4b]/12'
                            : 'border-white/10 bg-white/[0.03]'
                    }`}
                >
                    <div className="flex items-center gap-1.5">
                        <Thermometer
                            className={`h-3.5 w-3.5 shrink-0 ${
                                plan.featured ? 'text-[#f3c19b]' : 'text-neutral-400'
                            }`}
                        />
                        <span
                            className={`font-brand text-[9.5px] font-bold uppercase tracking-[0.12em] sm:text-[10px] ${
                                plan.featured ? 'text-[#f3c19b]' : 'text-neutral-200'
                            }`}
                        >
                            {plan.pasteName}
                        </span>
                    </div>
                    <p className="mt-0.5 text-[11.5px] leading-snug text-neutral-300 sm:text-[12px]">
                        {plan.pasteNote}
                    </p>
                </div>
            )}

            <ul className="mt-3 space-y-1.5 border-t border-white/10 pt-3 sm:mt-3.5 sm:space-y-2 sm:pt-3.5">
                {plan.features.map((feat) => (
                    <li
                        key={feat}
                        className="flex items-center gap-2 text-[12.5px] text-neutral-200 sm:gap-2.5 sm:text-[13.5px]"
                    >
                        <span
                            className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full sm:h-5 sm:w-5 ${
                                plan.featured
                                    ? 'bg-[#c17a4b]/25 text-[#f3c19b]'
                                    : 'bg-white/10 text-[#d9915f]'
                            }`}
                        >
                            <Check className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                        </span>
                        <span>{feat}</span>
                    </li>
                ))}
            </ul>

            <div className="mt-auto pt-3 sm:pt-4">
                <m.a
                    whileTap={{ scale: 0.98 }}
                    href={buildWhatsappUrl(plan.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-brand flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-[9.5px] font-bold uppercase tracking-[0.12em] transition-all sm:rounded-2xl sm:px-5 sm:py-3 sm:text-[10.5px] ${
                        plan.featured
                            ? 'bg-gradient-to-r from-[#f3c19b] via-[#d9915f] to-[#c17a4b] text-black shadow-[0_10px_24px_rgba(193,122,75,0.28)] hover:brightness-110'
                            : 'bg-white text-black hover:bg-[#e2a77c]'
                    }`}
                >
                    <span>Elegir {plan.name}</span>
                    <ArrowUpRight className="h-4 w-4" />
                </m.a>
            </div>
        </article>
    );
}
