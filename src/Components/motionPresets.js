// Shared animation presets so every section moves the same way.
export const ease = [0.22, 1, 0.36, 1];

export const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export const stagger = (gap = 0.1, delay = 0) => ({
    hidden: {},
    show: { transition: { staggerChildren: gap, delayChildren: delay } },
});
