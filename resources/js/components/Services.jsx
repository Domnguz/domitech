import { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'framer-motion';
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
            className="domi-section bg-light-dots relative flex flex-col justify-center bg-[#dfdfd9] py-4 text-[#111] sm:py-6 md:py-8 lg:py-10"
        >
            <div className="domi-container">
                {/* CABECERA COMPACTA */}
                <Reveal
                    variant="up"
                    className="flex flex-col gap-2.5 sm:gap-3 md:flex-row md:items-end md:justify-between"
                >
                    <div>
                        <p className="font-brand text-[9.5px] font-bold uppercase tracking-[0.22em] text-[#8c522d] sm:text-[10px]">
                            Qué hacemos en Tumbes
                        </p>
                        <h2 className="font-brand mt-1 text-[clamp(21px,min(5vw,4dvh),42px)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-[#111]">
                            Nuestros servicios
                        </h2>
                    </div>

                    {/* 3 PESTAÑAS CLARAS */}
                    <div
                        role="tablist"
                        aria-label="Categorías de servicio DomiTech"
                        className="grid grid-cols-[0.85fr_1.25fr_0.95fr] gap-1 rounded-xl border border-black/15 bg-white/80 p-1 shadow-[0_6px_18px_rgba(0,0,0,0.06)] backdrop-blur-sm sm:rounded-2xl sm:p-1.5 md:inline-flex md:gap-1"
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
                                    className={`font-brand relative truncate rounded-lg px-1.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.02em] transition-colors sm:rounded-xl sm:px-3.5 sm:py-2 sm:text-[10px] lg:px-5 lg:py-2.5 lg:text-[11px] ${
                                        active
                                            ? 'text-white'
                                            : 'text-[#444] hover:text-black'
                                    }`}
                                >
                                    {active && (
                                        <m.span
                                            layoutId="services-tab-pill"
                                            transition={{
                                                type: 'spring',
                                                stiffness: 420,
                                                damping: 32,
                                            }}
                                            className="absolute inset-0 -z-0 rounded-lg bg-[#111316] shadow-[0_4px_14px_rgba(0,0,0,0.2)] sm:rounded-xl"
                                        />
                                    )}
                                    <span className="relative z-10">{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </Reveal>

                {/* CONTENIDO DEL TAB ACTIVO — 2 COLUMNAS YA DESDE TABLET (md: 768px+) */}
                <AnimatePresence mode="wait">
                    <m.div
                        key={activeTab.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-3 grid gap-3 sm:mt-4 sm:gap-4 md:grid-cols-[1fr_1fr] md:items-center md:gap-5 lg:mt-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8"
                    >
                        {/* TARJETA VISUAL */}
                        <div className="overflow-hidden rounded-2xl border border-black/15 bg-[#08090c] shadow-[0_18px_45px_rgba(0,0,0,0.2)] sm:rounded-3xl">
                            <button
                                type="button"
                                onClick={() => setZoomSrc(currentImage)}
                                aria-label={`Ampliar imagen de ${activeTab.title}`}
                                className="group relative block aspect-[16/9] max-h-[24dvh] w-full cursor-zoom-in overflow-hidden bg-[#08090c] sm:max-h-[28dvh] md:max-h-[42dvh] lg:max-h-[46dvh]"
                            >
                                <AnimatePresence mode="wait">
                                    <m.img
                                        key={currentImage}
                                        src={currentImage}
                                        alt={activeTab.alt}
                                        loading="lazy"
                                        decoding="async"
                                        initial={{ opacity: 0.35, scale: 1.02 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0.2 }}
                                        transition={{ duration: 0.24, ease: 'easeOut' }}
                                        className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                                            activeTab.imageFit === 'contain'
                                                ? 'object-contain p-1.5'
                                                : 'object-cover'
                                        }`}
                                    />
                                </AnimatePresence>
                                <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/75 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md transition-colors group-hover:border-[#d9915f] group-hover:bg-[#a06037] sm:bottom-3 sm:right-3 sm:px-3 sm:text-[11px]">
                                    <Expand className="h-3 w-3" />
                                    Ver grande
                                </span>
                            </button>

                            {activeTab.gallery && (
                                <div className="grid grid-cols-4 gap-1 border-t border-white/10 bg-[#0d0f13] p-1 sm:gap-1.5 sm:p-1.5">
                                    {activeTab.gallery.map((pic, i) => {
                                        const isSelected = i === galleryIdx;
                                        return (
                                            <button
                                                key={pic.label}
                                                type="button"
                                                onClick={() => setGalleryIdx(i)}
                                                className={`font-brand relative rounded-md py-1 text-[8.5px] font-bold uppercase tracking-[0.06em] transition-colors sm:rounded-lg sm:py-1.5 sm:text-[9px] ${
                                                    isSelected
                                                        ? 'text-black'
                                                        : 'text-neutral-400 hover:bg-white/5 hover:text-white'
                                                }`}
                                            >
                                                {isSelected && (
                                                    <m.span
                                                        layoutId="gallery-pill"
                                                        transition={{
                                                            type: 'spring',
                                                            stiffness: 420,
                                                            damping: 32,
                                                        }}
                                                        className="absolute inset-0 rounded-md bg-gradient-to-r from-[#f3c19b] to-[#c17a4b] sm:rounded-lg"
                                                    />
                                                )}
                                                <span className="relative z-10">{pic.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        {/* TARJETA DE DETALLES COMPACTA Y LEGIBLE */}
                        <div className="rounded-2xl border border-black/12 bg-white/85 p-3.5 shadow-[0_14px_38px_rgba(0,0,0,0.08)] backdrop-blur-sm sm:rounded-3xl sm:p-5 lg:p-6">
                            <div className="flex items-center justify-between gap-2">
                                <h3 className="font-brand text-[15px] font-black uppercase tracking-[-0.02em] text-[#111] sm:text-[18px] lg:text-[21px]">
                                    {activeTab.title}
                                </h3>
                                <span className="font-brand shrink-0 rounded-md border border-[#a06037]/25 bg-[#a06037]/10 px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.1em] text-[#8c522d] sm:text-[9px]">
                                    {activeTab.shortLabel}
                                </span>
                            </div>

                            <p className="mt-1 text-[12.5px] leading-snug text-[#4a4a4a] sm:mt-1.5 sm:text-[14px] lg:text-[15px]">
                                {activeTab.subtitle}
                            </p>

                            <div className="mt-2.5 space-y-1.5 sm:mt-3.5 sm:space-y-2 lg:mt-4 lg:space-y-2.5">
                                {activeTab.items.map((item) => (
                                    <div
                                        key={item.title}
                                        className="flex items-start gap-2.5 rounded-xl border border-black/8 bg-[#f4f4f1] p-2 transition-colors hover:border-[#a06037]/35 hover:bg-white sm:gap-3 sm:rounded-2xl sm:p-2.5 lg:p-3"
                                    >
                                        <span className="font-brand mt-0.5 shrink-0 rounded bg-[#111316] px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.06em] text-[#e2a77c] sm:px-2 sm:text-[9px]">
                                            {item.badge}
                                        </span>
                                        <div className="min-w-0">
                                            <p className="font-brand text-[11px] font-bold uppercase text-[#111] sm:text-[12px] lg:text-[13px]">
                                                {item.title}
                                            </p>
                                            <p className="text-[12px] leading-snug text-[#4d4d4d] sm:text-[13px] lg:text-[13.5px]">
                                                {item.desc}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <m.a
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                href={buildWhatsappUrl(activeTab.whatsappText)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-brand mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#111316] px-4 py-2.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_10px_22px_rgba(0,0,0,0.18)] transition-colors hover:bg-[#a06037] sm:mt-4 sm:rounded-2xl sm:py-3 sm:text-[10.5px]"
                            >
                                {activeTab.ctaText}
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            </m.a>
                        </div>
                    </m.div>
                </AnimatePresence>
            </div>

            {/* LIGHTBOX ANIMADO */}
            <AnimatePresence>
                {zoomSrc && (
                    <m.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setZoomSrc(null)}
                        className="fixed inset-0 z-[700] flex items-center justify-center bg-black/90 p-3 backdrop-blur-md"
                    >
                        <m.div
                            initial={{ opacity: 0, scale: 0.94 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-[980px] overflow-hidden rounded-3xl border border-white/15 bg-black shadow-2xl"
                        >
                            <button
                                type="button"
                                onClick={() => setZoomSrc(null)}
                                aria-label="Cerrar imagen"
                                className="absolute right-3.5 top-3.5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/80 text-white transition-colors hover:bg-[#a06037]"
                            >
                                <X className="h-4 w-4" />
                            </button>
                            <img
                                src={zoomSrc}
                                alt="Vista ampliada DomiTech"
                                className="max-h-[84vh] w-full object-contain"
                            />
                        </m.div>
                    </m.div>
                )}
            </AnimatePresence>
        </section>
    );
}
