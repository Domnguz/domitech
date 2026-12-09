import { useEffect, useState } from 'react';
import { ArrowUpRight, Expand, X } from 'lucide-react';
import Reveal from './Reveal';
import { SERVICE_TABS, buildWhatsappUrl } from '../data/domitechData';

export default function Services() {
    const [activeTabId, setActiveTabId] = useState('flasheo');
    const [galleryIdx, setGalleryIdx] = useState(0);
    const [zoomSrc, setZoomSrc] = useState(null);

    const activeTab =
        SERVICE_TABS.find((t) => t.id === activeTabId) ?? SERVICE_TABS[0];

    const currentImage = activeTab.gallery
        ? activeTab.gallery[galleryIdx]?.src ?? activeTab.image
        : activeTab.image;

    useEffect(() => {
        setGalleryIdx(0);
    }, [activeTabId]);

    useEffect(() => {
        if (!zoomSrc) return;
        const onKey = (e) => {
            if (e.key === 'Escape') setZoomSrc(null);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [zoomSrc]);

    return (
        <section
            id="servicios"
            className="relative flex min-h-[100dvh] flex-col justify-center bg-[#d5d6d3] py-10 text-[#111] lg:py-16"
        >
            <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
                {/* CABECERA COMPACTA */}
                <Reveal
                    variant="up"
                    className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
                >
                    <div>
                        <p className="font-brand text-[10px] font-bold uppercase tracking-[0.24em] text-[#8c522d]">
                            Qué hacemos en Tumbes
                        </p>
                        <h2 className="font-brand mt-1 text-[clamp(24px,5.5vw,44px)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-[#111]">
                            Nuestros servicios
                        </h2>
                    </div>

                    {/* 3 PESTAÑAS CLARAS */}
                    <div
                        role="tablist"
                        aria-label="Categorías de servicio DomiTech"
                        className="grid grid-cols-[0.85fr_1.25fr_0.95fr] gap-1 rounded-xl border border-black/15 bg-[#e6e7e4] p-1 sm:inline-flex sm:gap-1.5"
                    >
                        {SERVICE_TABS.map((tab) => {
                            const active = tab.id === activeTab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setActiveTabId(tab.id)}
                                    className={`font-brand truncate rounded-lg px-1.5 py-2 text-[9px] font-bold uppercase tracking-[0.02em] transition-colors sm:px-4 sm:text-[11px] sm:tracking-[0.06em] ${
                                        active
                                            ? 'bg-[#111315] text-white'
                                            : 'text-[#444] hover:bg-white/70 hover:text-black'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                </Reveal>

                {/* CONTENIDO DEL TAB ACTIVO */}
                <div
                    key={activeTab.id}
                    className="animate-fade-up mt-5 grid gap-4 lg:mt-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-8"
                >
                    {/* IMAGEN SIN RECORTES */}
                    <Reveal
                        variant="scale"
                        delay={80}
                        className="overflow-hidden rounded-2xl border border-black/15 bg-[#060606] shadow-[0_18px_45px_rgba(0,0,0,0.16)]"
                    >
                        <button
                            type="button"
                            onClick={() => setZoomSrc(currentImage)}
                            aria-label={`Ampliar imagen de ${activeTab.title}`}
                            className="group relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden bg-[#060606]"
                        >
                            <img
                                src={currentImage}
                                alt={activeTab.alt}
                                className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.02] ${
                                    activeTab.imageFit === 'contain'
                                        ? 'object-contain p-1'
                                        : 'object-cover'
                                }`}
                            />
                            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1 text-[11px] font-semibold text-white">
                                <Expand className="h-3 w-3" />
                                Ver grande
                            </span>
                        </button>

                        {activeTab.gallery && (
                            <div className="grid grid-cols-4 gap-1 border-t border-white/10 bg-[#0d0e10] p-1.5">
                                {activeTab.gallery.map((pic, i) => (
                                    <button
                                        key={pic.label}
                                        type="button"
                                        onClick={() => setGalleryIdx(i)}
                                        className={`font-brand rounded-md py-1.5 text-[9px] font-bold uppercase tracking-[0.08em] transition-colors ${
                                            i === galleryIdx
                                                ? 'bg-[#c17a4b] text-black'
                                                : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                                        }`}
                                    >
                                        {pic.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </Reveal>

                    {/* LISTA CLARA Y BREVE (3 PUNTOS) */}
                    <Reveal
                        variant="up"
                        delay={150}
                        className="rounded-2xl border border-black/15 bg-[#ecece9] p-4 sm:p-6 lg:p-7"
                    >
                        <div className="flex items-center justify-between gap-2">
                            <h3 className="font-brand text-[18px] font-black uppercase tracking-[-0.02em] text-[#111] sm:text-[22px]">
                                {activeTab.title}
                            </h3>
                            <span className="font-brand shrink-0 rounded-md bg-black/10 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#333]">
                                {activeTab.shortLabel}
                            </span>
                        </div>

                        <p className="mt-1.5 text-[13.5px] leading-snug text-[#4d4d4d] sm:text-[15px]">
                            {activeTab.subtitle}
                        </p>

                        <div className="mt-4 divide-y divide-black/10 border-y border-black/10">
                            {activeTab.items.map((item) => (
                                <div key={item.title} className="flex items-start gap-3 py-2.5 sm:py-3.5">
                                    <span className="font-brand mt-0.5 shrink-0 rounded bg-[#111315] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-[#e2a77c]">
                                        {item.badge}
                                    </span>
                                    <div className="min-w-0">
                                        <p className="font-brand text-[12px] font-bold uppercase text-[#111] sm:text-[13px]">
                                            {item.title}
                                        </p>
                                        <p className="text-[13px] leading-snug text-[#4a4a4a] sm:text-[14px]">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <a
                            href={buildWhatsappUrl(activeTab.whatsappText)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-brand mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#111315] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#a06037] sm:py-3.5 sm:text-[11px]"
                        >
                            {activeTab.ctaText}
                            <ArrowUpRight className="h-4 w-4" />
                        </a>
                    </Reveal>
                </div>
            </div>

            {/* LIGHTBOX SIMPLE */}
            {zoomSrc && (
                <div
                    onClick={() => setZoomSrc(null)}
                    className="fixed inset-0 z-[700] flex items-center justify-center bg-black/90 p-3"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-[980px] overflow-hidden rounded-2xl border border-white/15 bg-black"
                    >
                        <button
                            type="button"
                            onClick={() => setZoomSrc(null)}
                            aria-label="Cerrar imagen"
                            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/80 text-white hover:bg-[#a06037]"
                        >
                            <X className="h-4 w-4" />
                        </button>
                        <img
                            src={zoomSrc}
                            alt="Vista ampliada DomiTech"
                            className="max-h-[84vh] w-full object-contain"
                        />
                    </div>
                </div>
            )}
        </section>
    );
}
