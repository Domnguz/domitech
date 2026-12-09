import { useEffect, useRef } from 'react';

export default function ScrollProgressBar() {
    const barRef = useRef(null);

    useEffect(() => {
        let ticking = false;

        const update = () => {
            ticking = false;
            const bar = barRef.current;
            if (!bar) return;
            const doc = document.documentElement;
            const scrollable = doc.scrollHeight - window.innerHeight;
            const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
            bar.style.transform = `scaleX(${progress})`;
        };

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };

        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, []);

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 right-0 top-0 z-[100] h-[2px] bg-transparent"
        >
            <div
                ref={barRef}
                style={{ transform: 'scaleX(0)' }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#a06037] via-[#e2a77c] to-white will-change-transform"
            />
        </div>
    );
}
