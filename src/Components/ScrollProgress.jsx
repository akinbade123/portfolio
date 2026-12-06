import { motion, useScroll, useSpring } from "motion/react";

// Thin bar along the top of the page that fills as you scroll.
const ScrollProgress = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 });

    return (
        <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-linear-to-r from-indigo-500 to-violet-500"
        />
    );
};

export default ScrollProgress;
