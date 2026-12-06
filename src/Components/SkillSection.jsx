import { useRef } from "react";
import {
    motion,
    useAnimationFrame,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    useVelocity,
} from "motion/react";
import SkillCard from "./SkillCard";
import SkillIcon from "./SkillIcon";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { skills } from "../data/portfolio";

// Every skill from every group, for the scrolling logo strip
const allSkills = skills.flatMap((g) => g.items);

// Keeps v inside [min, max) so the row loops forever
const wrap = (min, max, v) => {
    const range = max - min;
    return ((((v - min) % range) + range) % range) + min;
};

// Endless row of logos driven by Motion (scroll-velocity marquee):
// drifts on its own, speeds up while the page scrolls, flips direction
// when scrolling up, leans with the speed, and slows down on hover.
const VelocityMarquee = ({ items: source, baseVelocity = 2 }) => {
    // repeat until one copy is wider than a big screen, then render two copies (loop at -50%)
    const items = Array.from({ length: Math.max(1, Math.ceil(12 / source.length)) }, () => source).flat();

    const reduceMotion = useReducedMotion();
    const baseX = useMotionValue(0);
    const { scrollY } = useScroll();
    const scrollVelocity = useVelocity(scrollY);
    const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
    const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], { clamp: false });
    const skewX = useTransform(smoothVelocity, [-2500, 0, 2500], [8, 0, -8]);
    const hoverSpeed = useSpring(1, { stiffness: 120, damping: 20 });
    const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
    const direction = useRef(1);

    useAnimationFrame((_, delta) => {
        if (reduceMotion) return;
        const vf = velocityFactor.get();
        if (vf < 0) direction.current = -1;
        else if (vf > 0) direction.current = 1;
        // % of the track per second, boosted by scroll speed, damped on hover
        const moveBy = direction.current * baseVelocity * (delta / 1000) * (1 + Math.abs(vf)) * hoverSpeed.get();
        baseX.set(baseX.get() - moveBy);
    });

    return (
        // decorative: the cards above already list every skill for screen readers
        <motion.div
            aria-hidden="true"
            onHoverStart={() => hoverSpeed.set(0.15)}
            onHoverEnd={() => hoverSpeed.set(1)}
            className="relative overflow-hidden py-2 mask-[linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        >
            <motion.div style={{ x }} className="flex w-max">
                {[...items, ...items].map((skill, i) => (
                    <motion.div
                        key={`${skill.name}-${i}`}
                        style={{ skewX }}
                        whileHover={{ y: -4, scale: 1.06 }}
                        transition={{ type: "spring", stiffness: 400, damping: 20 }}
                        className="mr-4 flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm text-sm font-medium text-slate-700 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md hover:shadow-indigo-100 transition-colors"
                    >
                        <SkillIcon name={skill.name} icon={skill.icon} className="w-5 h-5" />
                        {skill.name}
                    </motion.div>
                ))}
            </motion.div>
        </motion.div>
    );
};

const SkillSection = () => {
    // Split the logos into two rows that scroll in opposite directions
    const half = Math.ceil(allSkills.length / 2);

    return (
        <section id="skills" className="relative overflow-hidden py-16 md:py-24 bg-slate-50">
            {/* faint dotted grid + glow in the background */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle,rgb(148_163_184/0.35)_1px,transparent_1px)] bg-size-[22px_22px] mask-[radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
            />
            <div
                aria-hidden="true"
                className="absolute top-1/3 left-1/2 -translate-x-1/2 w-160 h-72 rounded-full bg-indigo-200/40 blur-3xl"
            />

            <div className="relative max-w-5xl mx-auto px-4 md:px-6">
                <SectionHeader title="Skills" subtitle="My technical stack" />

                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                    {skills.map((group, i) => (
                        <Reveal key={group.title} delay={i * 0.15} className="h-full">
                            <SkillCard title={group.title} items={group.items} />
                        </Reveal>
                    ))}
                </div>
            </div>

            {/* Logo strip — full width */}
            <Reveal className="relative mt-14 md:mt-16 space-y-3" delay={0.2}>
                <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 mb-5">
                    Tools I work with every day
                </p>
                <VelocityMarquee items={allSkills.slice(0, half)} baseVelocity={2} />
                <VelocityMarquee items={allSkills.slice(half)} baseVelocity={-2} />
            </Reveal>
        </section>
    );
};

export default SkillSection;
