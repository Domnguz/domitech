import { useEffect, useRef, useState } from 'react';

export default function Reveal({
    children,
    variant = 'up',
    delay = 0,
    className = '',
    as: Tag = 'div',
}) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        if (
            typeof window === 'undefined' ||
            !('IntersectionObserver' in window) ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        setVisible(true);
                        observer.unobserve(el);
                        break;
                    }
                }
            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -30px 0px',
            }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <Tag
            ref={ref}
            data-reveal={variant}
            data-visible={visible ? 'true' : 'false'}
            style={delay ? { transitionDelay: `${delay}ms` } : undefined}
            className={`domi-reveal ${className}`}
        >
            {children}
        </Tag>
    );
}
