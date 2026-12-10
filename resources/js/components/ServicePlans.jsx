import { useState } from 'react';
import { Check, ArrowUpRight, Thermometer } from 'lucide-react';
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
            className="flex min-h-[100dvh] flex-col justify-center border-y border-white/10 bg-[#07080a] py-10 text-white lg:py-16"
        >
            <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
                {/* CABECERA */}
                <Reveal
                    variant="up"
                    className="mx-auto flex max-w-[920px] flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
                >
                    <div>
                        <p className="font-brand text-[10px] font-bold uppercase tracking-[0.24em] text-[#d9915f]">
                            Planes de mantenimiento · Consolas
                        </p>
                        <h2 className="font-brand mt-1 text-[clamp(24px,5.5vw,44px)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-white">
                            Precios claros
                        </h2>
                    </div>
                    <p className="max-w-[400px] text-[13.5px] text-neutral-400 sm:text-right sm:text-[14px]">
                        Para flasheo PS2/PS3/PS4, PC, laptops u Office te damos el precio exacto por WhatsApp.
                    </p>
                </Reveal>

                {/* MÓVIL (ANDROID): SELECTOR COMPACTO DE 2 PLANES */}
                <Reveal variant="up" delay={90} className="mt-5 lg:hidden">
                    <div
                        role="tablist"
                        aria-label="Seleccionar plan"
                        className="grid grid-cols-2 gap-1.5 rounded-xl border border-white/10 bg-[#101215] p-1"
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
                                    className={`rounded-lg py-2.5 text-center transition-colors ${
                                        active
                                            ? 'bg-[#c17a4b] text-black'
                                            : 'text-neutral-300 hover:bg-white/5'
                                    }`}
                                >
                                    <span className="font-brand block text-[10px] font-bold uppercase">
                                        {plan.name}
                                    </span>
                                    <span className="block text-[11px] font-bold opacity-90">
                                        {plan.price}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="animate-fade-up mt-3.5" key={activeMobilePlan.id}>
                        <PlanCard plan={activeMobilePlan} />
                    </div>
                </Reveal>

                {/* PC: 2 COLUMNAS EQUILIBRADAS Y CENTRADAS */}
                <div className="mx-auto mt-8 hidden max-w-[920px] gap-6 lg:grid lg:grid-cols-2">
                    {PLANS.map((plan, idx) => (
                        <Reveal key={plan.id} variant="up" delay={idx * 100} className="h-full">
                            <PlanCard plan={plan} />
                        </Reveal>
                    ))}
                </div>

                {/* BARRA COMPACTA PARA FLASHEO / PC / OFFICE */}
                <Reveal
                    variant="up"
                    delay={180}
                    className="mx-auto mt-4 flex max-w-[920px] flex-col items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center sm:flex-row sm:text-left lg:mt-6"
                >
                    <span className="text-[13px] text-neutral-300">
                        ¿Buscas <strong className="text-white">flasheo PS2/PS3/PS4</strong>,{' '}
                        <strong className="text-white">limpieza/mejora de PC</strong> o{' '}
                        <strong className="text-white">activación de Office</strong>?
                    </span>
                    <a
                        href={customQuoteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-brand inline-flex shrink-0 items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#e2a77c] hover:text-white"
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
            className={`flex h-full flex-col rounded-2xl border p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6 ${
                plan.featured
                    ? 'border-[#c17a4b]/70 bg-[#121417]'
                    : 'border-white/12 bg-[#0d0f12]'
            }`}
        >
            <div className="flex items-center justify-between gap-2">
                <span className="font-brand text-[10px] font-bold uppercase tracking-[0.18em] text-[#d9915f]">
                    {plan.tag}
                </span>
                <span className="font-brand text-[26px] font-black text-white sm:text-[32px]">
                    {plan.price}
                </span>
            </div>

            <h3 className="font-brand mt-1 text-[20px] font-black uppercase text-white sm:text-[24px]">
                Plan {plan.name}
            </h3>

            <p className="mt-1.5 text-[13.5px] leading-snug text-neutral-400">
                {plan.summary}
            </p>

            {plan.pasteName && (
                <div
                    className={`mt-3.5 rounded-xl border px-3.5 py-2.5 ${
                        plan.featured
                            ? 'border-[#c17a4b]/40 bg-[#c17a4b]/10'
                            : 'border-white/10 bg-white/[0.03]'
                    }`}
                >
                    <div className="flex items-center gap-1.5">
                        <Thermometer
                            className={`h-3.5 w-3.5 shrink-0 ${
                                plan.featured ? 'text-[#e2a77c]' : 'text-neutral-400'
                            }`}
                        />
                        <span
                            className={`font-brand text-[10px] font-bold uppercase tracking-[0.14em] ${
                                plan.featured ? 'text-[#e2a77c]' : 'text-neutral-300'
                            }`}
                        >
                            {plan.pasteName}
                        </span>
                    </div>
                    <p className="mt-1 text-[12px] leading-snug text-neutral-300">
                        {plan.pasteNote}
                    </p>
                </div>
            )}

            <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                {plan.features.map((feat) => (
                    <li
                        key={feat}
                        className="flex items-center gap-2.5 text-[13.5px] text-neutral-200"
                    >
                        <Check className="h-4 w-4 shrink-0 text-[#d9915f]" />
                        <span>{feat}</span>
                    </li>
                ))}
            </ul>

            <div className="mt-auto pt-5">
                <a
                    href={buildWhatsappUrl(plan.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`font-brand flex w-full items-center justify-between rounded-xl px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors ${
                        plan.featured
                            ? 'bg-[#c17a4b] text-black hover:bg-[#e2a77c]'
                            : 'bg-white text-black hover:bg-[#e2a77c]'
                    }`}
                >
                    <span>Elegir {plan.name}</span>
                    <ArrowUpRight className="h-4 w-4" />
                </a>
            </div>
        </article>
    );
}
