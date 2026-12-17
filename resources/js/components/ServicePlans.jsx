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
            className="bg-tech-grid relative flex flex-col justify-center overflow-hidden border-y border-white/10 bg-[#07080b] py-14 text-white lg:min-h-[760px] lg:py-24"
        >
            {/* Luz ambiental focalizada en Plan Plus */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_46%_at_68%_50%,rgba(193,122,75,0.16),transparent_68%)]"
            />

            <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
                {/* CABECERA */}
                <Reveal
                    variant="up"
                    className="mx-auto flex max-w-[940px] flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
                >
                    <div>
                        <p className="font-brand text-[10px] font-bold uppercase tracking-[0.24em] text-[#d9915f]">
                            Planes de mantenimiento · Consolas
                        </p>
                        <h2 className="font-brand mt-1.5 text-[clamp(24px,5.5vw,44px)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-white">
                            Precios claros
                        </h2>
                    </div>
                    <p className="max-w-[400px] text-[13.5px] text-neutral-400 sm:text-right sm:text-[14.5px]">
                        Para flasheo PS2/PS3/PS4, PC, laptops u Office te damos el precio exacto por WhatsApp.
                    </p>
                </Reveal>

                {/* MÓVIL: SELECTOR FLUIDO DE 2 PLANES */}
                <Reveal variant="up" delay={80} className="mt-5 lg:hidden">
                    <div
                        role="tablist"
                        aria-label="Seleccionar plan"
                        className="grid grid-cols-2 gap-1.5 rounded-2xl border border-white/10 bg-[#101216] p-1.5"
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
                                    className={`relative rounded-xl py-2.5 text-center transition-colors ${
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
                                            className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#f3c19b] to-[#c17a4b]"
                                        />
                                    )}
                                    <span className="font-brand relative z-10 block text-[10px] font-bold uppercase">
                                        {plan.name}
                                    </span>
                                    <span className="relative z-10 block text-[11px] font-bold opacity-90">
                                        {plan.price}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <AnimatePresence mode="wait">
                        <m.div
                            key={activeMobilePlan.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.22, ease: 'easeOut' }}
                            className="mt-4"
                        >
                            <PlanCard plan={activeMobilePlan} />
                        </m.div>
                    </AnimatePresence>
                </Reveal>

                {/* PC: 2 COLUMNAS EQUILIBRADAS */}
                <div className="mx-auto mt-9 hidden max-w-[940px] gap-6 lg:grid lg:grid-cols-2">
                    {PLANS.map((plan, idx) => (
                        <Reveal key={plan.id} variant="up" delay={idx * 100} className="h-full">
                            <PlanCard plan={plan} />
                        </Reveal>
                    ))}
                </div>

                {/* BARRA COMPACTA PARA FLASHEO / PC / OFFICE */}
                <Reveal
                    variant="up"
                    delay={160}
                    className="mx-auto mt-5 flex max-w-[940px] flex-col items-center justify-between gap-2.5 rounded-2xl border border-white/10 bg-white/[0.035] px-5 py-3.5 text-center backdrop-blur-sm sm:flex-row sm:text-left lg:mt-7"
                >
                    <span className="text-[13.5px] text-neutral-300">
                        ¿Buscas <strong className="text-white">flasheo PS2/PS3/PS4</strong>,{' '}
                        <strong className="text-white">limpieza/mejora de PC</strong> o{' '}
                        <strong className="text-white">activación de Office</strong>?
                    </span>
                    <a
                        href={customQuoteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-brand inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#d9915f]/40 bg-[#c17a4b]/15 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#f3c19b] transition-colors hover:bg-[#c17a4b] hover:text-black"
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
            className={`relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1.5 sm:p-7 ${
                plan.featured
                    ? 'copper-ring border-[#d9915f]/60 bg-gradient-to-b from-[#171310] via-[#111317] to-[#0d0f13]'
                    : 'border-white/12 bg-[#0d0f13]/95 hover:border-white/25'
            }`}
        >
            {/* Línea superior de brillo para el plan destacado */}
            {plan.featured && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#f3c19b] to-transparent"
                />
            )}

            <div className="flex items-center justify-between gap-2">
                <span
                    className={`font-brand inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[9.5px] font-bold uppercase tracking-[0.16em] ${
                        plan.featured
                            ? 'border border-[#d9915f]/50 bg-[#c17a4b]/20 text-[#f3c19b]'
                            : 'border border-white/12 bg-white/[0.04] text-[#d9915f]'
                    }`}
                >
                    {plan.featured && <Sparkles className="h-3 w-3" />}
                    {plan.tag}
                </span>
                <span className="font-brand text-[28px] font-black text-white sm:text-[34px]">
                    {plan.price}
                </span>
            </div>

            <h3 className="font-brand mt-3 text-[21px] font-black uppercase text-white sm:text-[25px]">
                Plan {plan.name}
            </h3>

            <p className="mt-1.5 text-[14px] leading-snug text-neutral-400">
                {plan.summary}
            </p>

            {plan.pasteName && (
                <div
                    className={`mt-4 rounded-2xl border px-4 py-3 ${
                        plan.featured
                            ? 'border-[#d9915f]/45 bg-[#c17a4b]/12'
                            : 'border-white/10 bg-white/[0.03]'
                    }`}
                >
                    <div className="flex items-center gap-1.5">
                        <Thermometer
                            className={`h-4 w-4 shrink-0 ${
                                plan.featured ? 'text-[#f3c19b]' : 'text-neutral-400'
                            }`}
                        />
                        <span
                            className={`font-brand text-[10px] font-bold uppercase tracking-[0.14em] ${
                                plan.featured ? 'text-[#f3c19b]' : 'text-neutral-200'
                            }`}
                        >
                            {plan.pasteName}
                        </span>
                    </div>
                    <p className="mt-1 text-[12.5px] leading-snug text-neutral-300">
                        {plan.pasteNote}
                    </p>
                </div>
            )}

            <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                {plan.features.map((feat) => (
                    <li
                        key={feat}
                        className="flex items-center gap-2.5 text-[14px] text-neutral-200"
                    >
                        <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                                plan.featured
                                    ? 'bg-[#c17a4b]/25 text-[#f3c19b]'
                                    : 'bg-white/10 text-[#d9915f]'
                            }`}
                        >
                            <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{feat}</span>
                    </li>
                ))}
            </ul>

            <div className="mt-auto pt-6">
                <m.a
                    whileTap={{ scale: 0.98 }}
                    href={buildWhatsappUrl(plan.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-brand flex w-full items-center justify-between rounded-2xl px-5 py-3.5 text-[10.5px] font-bold uppercase tracking-[0.12em] transition-all ${
                        plan.featured
                            ? 'bg-gradient-to-r from-[#f3c19b] via-[#d9915f] to-[#c17a4b] text-black shadow-[0_12px_28px_rgba(193,122,75,0.28)] hover:brightness-110'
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
