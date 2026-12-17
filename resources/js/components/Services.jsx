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
            className="bg-light-dots relative flex flex-col justify-center bg-[#dfdfd9] py-14 text-[#111] lg:min-h-[760px] lg:py-24"
        >
            <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8">
                {/* CABECERA COMPACTA */}
                <Reveal
                    variant="up"
                    className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
                >
                    <div>
                        <p className="font-brand text-[10px] font-bold uppercase tracking-[0.24em] text-[#8c522d]">
                            Qué hacemos en Tumbes
                        </p>
                        <h2 className="font-brand mt-1.5 text-[clamp(24px,5.5vw,44px)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-[#111]">
                            Nuestros servicios
                        </h2>
                    </div>

                    {/* 3 PESTAÑAS CON PILL DESLIZANTE (FRAMER MOTION) */}
                    <div
                        role="tablist"
                        aria-label="Categorías de servicio DomiTech"
                        className="grid grid-cols-[0.85fr_1.25fr_0.95fr] gap-1 rounded-2xl border border-black/15 bg-white/75 p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.06)] backdrop-blur-sm sm:inline-flex sm:gap-1.5"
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
                                    className={`font-brand relative truncate rounded-xl px-2 py-2.5 text-[9px] font-bold uppercase tracking-[0.03em] transition-colors sm:px-5 sm:text-[11px] sm:tracking-[0.06em] ${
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
                                            className="absolute inset-0 -z-0 rounded-xl bg-[#111316] shadow-[0_6px_16px_rgba(0,0,0,0.22)]"
                                        />
                                    )}
                                    <span className="relative z-10">{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </Reveal>

                {/* CONTENIDO DEL TAB ACTIVO CON TRANSICIÓN SUAVE */}
                <AnimatePresence mode="wait">
                    <m.div
                        key={activeTab.id}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="mt-6 grid gap-5 lg:mt-9 lg:grid-cols-[1.12fr_0.88fr] lg:items-center lg:gap-8"
                    >
                        {/* TARJETA VISUAL */}
                        <div className="overflow-hidden rounded-3xl border border-black/15 bg-[#08090c] shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
                            <button
                                type="button"
                                onClick={() => setZoomSrc(currentImage)}
                                aria-label={`Ampliar imagen de ${activeTab.title}`}
                                className="group relative block aspect-[16/9] w-full cursor-zoom-in overflow-hidden bg-[#08090c]"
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
                                        transition={{ duration: 0.26, ease: 'easeOut' }}
                                        className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                                            activeTab.imageFit === 'contain'
                                                ? 'object-contain p-2'
                                                : 'object-cover'
                                        }`}
                                    />
                                </AnimatePresence>
                                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition-colors group-hover:border-[#d9915f] group-hover:bg-[#a06037]">
                                    <Expand className="h-3 w-3" />
                                    Ver grande
                                </span>
                            </button>

                            {activeTab.gallery && (
                                <div className="grid grid-cols-4 gap-1.5 border-t border-white/10 bg-[#0d0f13] p-2">
                                    {activeTab.gallery.map((pic, i) => {
                                        const isSelected = i === galleryIdx;
                                        return (
                                            <button
                                                key={pic.label}
                                                type="button"
                                                onClick={() => setGalleryIdx(i)}
                                                className={`font-brand relative rounded-lg py-2 text-[9px] font-bold uppercase tracking-[0.08em] transition-colors ${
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
                                                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#f3c19b] to-[#c17a4b]"
                                                    />
                                                )}
                                                <span className="relative z-10">{pic.label}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>

                        {/* TARJETA DE DETALLES */}
                        <div className="rounded-3xl border border-black/12 bg-white/80 p-5 shadow-[0_18px_45px_rgba(0,0,0,0.08)] backdrop-blur-sm sm:p-7">
                            <div className="flex items-center justify-between gap-2">
                                <h3 className="font-brand text-[18px] font-black uppercase tracking-[-0.02em] text-[#111] sm:text-[22px]">
                                    {activeTab.title}
                                </h3>
                                <span className="font-brand shrink-0 rounded-lg border border-[#a06037]/25 bg-[#a06037]/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-[#8c522d]">
                                    {activeTab.shortLabel}
                                </span>
                            </div>

                            <p className="mt-2 text-[14px] leading-snug text-[#4a4a4a] sm:text-[15.5px]">
                                {activeTab.subtitle}
                            </p>

                            <div className="mt-5 space-y-2.5">
                                {activeTab.items.map((item) => (
                                    <div
                                        key={item.title}
                                        className="flex items-start gap-3 rounded-2xl border border-black/8 bg-[#f4f4f1] p-3 transition-colors hover:border-[#a06037]/35 hover:bg-white sm:p-3.5"
                                    >
                                        <span className="font-brand mt-0.5 shrink-0 rounded-md bg-[#111316] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#e2a77c]">
                                            {item.badge}
                                        </span>
                                        <div className="min-w-0">
                                            <p className="font-brand text-[12px] font-bold uppercase text-[#111] sm:text-[13px]">
                                                {item.title}
                                            </p>
                                            <p className="mt-0.5 text-[13px] leading-snug text-[#4d4d4d] sm:text-[14px]">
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
                                className="font-brand mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#111316] px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_12px_26px_rgba(0,0,0,0.18)] transition-colors hover:bg-[#a06037] sm:text-[11px]"
                            >
                                {activeTab.ctaText}
                                <ArrowUpRight className="h-4 w-4" />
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
