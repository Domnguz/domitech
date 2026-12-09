import { useState } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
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
                <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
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
                </div>

                {/* MÓVIL (ANDROID): SELECTOR COMPACTO -> CABE EN 1 PANTALLA SIN SCROLL ETERNO */}
                <div className="mt-5 lg:hidden">
                    <div
                        role="tablist"
                        aria-label="Seleccionar plan"
                        className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/10 bg-[#101215] p-1"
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
                                    className={`rounded-lg py-2 text-center transition-colors ${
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
                </div>

                {/* PC: 3 COLUMNAS LIMPIAS */}
                <div className="mt-8 hidden gap-5 lg:grid lg:grid-cols-3">
                    {PLANS.map((plan) => (
                        <PlanCard key={plan.id} plan={plan} />
                    ))}
                </div>

                {/* BARRA COMPACTA PARA FLASHEO / PC / OFFICE */}
                <div className="mt-4 flex flex-col items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center sm:flex-row sm:text-left lg:mt-6">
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
                </div>
            </div>
        </section>
    );
}

function PlanCard({ plan }) {
    return (
        <article
            className={`flex flex-col rounded-2xl border p-5 sm:p-6 ${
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

            <a
                href={buildWhatsappUrl(plan.whatsappText)}
                target="_blank"
                rel="noopener noreferrer"
                className={`font-brand mt-5 flex w-full items-center justify-between rounded-xl px-4 py-3 text-[10px] font-bold uppercase tracking-[0.12em] transition-colors ${
                    plan.featured
                        ? 'bg-[#c17a4b] text-black hover:bg-[#e2a77c]'
                        : 'bg-white text-black hover:bg-[#e2a77c]'
                }`}
            >
                <span>Elegir {plan.name}</span>
                <ArrowUpRight className="h-4 w-4" />
            </a>
        </article>
    );
}
