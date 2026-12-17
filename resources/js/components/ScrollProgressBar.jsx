import { m, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgressBar() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 220,
        damping: 32,
        restDelta: 0.001,
    });

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 right-0 top-0 z-[100] h-[2.5px] bg-transparent"
        >
            <m.div
                style={{ scaleX }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#a06037] via-[#e2a77c] to-white shadow-[0_0_12px_rgba(226,167,124,0.75)] will-change-transform"
            />
        </div>
    );
}
