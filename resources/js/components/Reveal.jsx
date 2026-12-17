import { m } from 'framer-motion';

const VARIANTS = {
    up: { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 } },
    left: { initial: { opacity: 0, x: -24 }, animate: { opacity: 1, x: 0 } },
    right: { initial: { opacity: 0, x: 24 }, animate: { opacity: 1, x: 0 } },
    scale: { initial: { opacity: 0, scale: 0.96, y: 12 }, animate: { opacity: 1, scale: 1, y: 0 } },
};

export default function Reveal({
    children,
    variant = 'up',
    delay = 0,
    className = '',
    as = 'div',
}) {
    const MotionTag = m[as] ?? m.div;
    const preset = VARIANTS[variant] ?? VARIANTS.up;

    return (
        <MotionTag
            initial={preset.initial}
            whileInView={preset.animate}
            viewport={{ once: true, amount: 0.14 }}
            transition={{
                duration: 0.55,
                delay: delay / 1000,
                ease: [0.22, 1, 0.36, 1],
            }}
            className={className}
        >
            {children}
        </MotionTag>
    );
}
