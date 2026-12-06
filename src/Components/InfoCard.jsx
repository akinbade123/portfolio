import { useEffect, useRef } from "react";
import { animate, motion, useInView } from "motion/react";

// Counts the number inside text like "4 Years" or "20+" up from 0 when it scrolls into view.
const CountUp = ({ text }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true });
    const match = /(\d+)/.exec(text ?? "");

    useEffect(() => {
        if (!inView || !match || !ref.current) return;
        const target = Number(match[1]);
        const controls = animate(0, target, {
            duration: 1.6,
            ease: "easeOut",
            onUpdate: (v) => {
                if (ref.current) ref.current.textContent = text.replace(match[1], Math.round(v));
            },
        });
        return () => controls.stop();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [inView, text]);

    // Start at 0 (the real text is used if there's no number)
    return <span ref={ref}>{match ? text.replace(match[1], "0") : text}</span>;
};

// Stat tile: big counting number with a label underneath.
const InfoCard = ({ icon, title, text }) => {
    return (
        <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-4 sm:p-5 text-left shadow-sm hover:shadow-xl hover:shadow-indigo-100/60 hover:border-indigo-200 transition-[box-shadow,border-color] duration-300 min-w-0"
        >
            {/* corner glow on hover */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-10 w-24 h-24 rounded-full bg-indigo-400/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
            <div className="relative w-9 h-9 rounded-xl bg-indigo-50 grid place-items-center mb-3 group-hover:bg-indigo-600 group-hover:[&>svg]:text-white transition-colors">
                {icon}
            </div>
            <p className="relative text-2xl sm:text-3xl font-bold tracking-tight bg-linear-to-br from-slate-900 to-indigo-600 bg-clip-text text-transparent truncate">
                <CountUp text={text} />
            </p>
            <h4 className="relative mt-1 text-xs sm:text-sm text-slate-500 truncate">{title}</h4>
        </motion.div>
    );
};

export default InfoCard;
