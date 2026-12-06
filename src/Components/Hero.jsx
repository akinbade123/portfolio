import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { profile, skills, experience } from "../data/portfolio";
import SmartImage from "./SmartImage";
import SocialLinks from "./SocialLinks";
import SkillIcon from "./SkillIcon";
import { ease, fadeUp, stagger } from "./motionPresets";

// Words that rotate in "I build ___ web apps."
const WORDS = ["fast", "responsive", "accessible", "scalable", "beautiful"];
const LONGEST = WORDS.reduce((a, b) => (b.length > a.length ? b : a));

// Logos that orbit the photo (first 6 skills from portfolio.js)
const ORBIT = skills.flatMap((g) => g.items).slice(0, 6);
const techCount = skills.reduce((n, g) => n + g.items.length, 0);
const currentCompany = experience[0]?.company?.split("—")[0].trim();

// Blob shapes the photo frame morphs between
const blobs = [
    "30% 70% 70% 30% / 30% 30% 70% 70%",
    "60% 40% 30% 70% / 60% 30% 70% 40%",
    "40% 60% 60% 40% / 70% 50% 50% 30%",
    "30% 70% 70% 30% / 30% 30% 70% 70%",
];

const RotatingWord = () => {
    const [i, setI] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2200);
        return () => clearInterval(id);
    }, []);

    return (
        <span className="relative inline-grid align-bottom overflow-hidden">
            {/* invisible longest word reserves the width so nothing jumps */}
            <span className="invisible col-start-1 row-start-1">{LONGEST}</span>
            <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                    key={WORDS[i]}
                    className="col-start-1 row-start-1 bg-linear-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent"
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.5, ease }}
                >
                    {WORDS[i]}
                </motion.span>
            </AnimatePresence>
        </span>
    );
};

const Stat = ({ value, label }) => (
    <div className="text-center lg:text-left">
        <p className="text-2xl sm:text-3xl font-bold text-slate-800">{value}</p>
        <p className="text-xs sm:text-sm text-slate-500">{label}</p>
    </div>
);

const Hero = () => {
    const nameWords = profile.name.split(" ");

    // Mouse position inside the hero (0–1), used for the spotlight and parallax
    const mx = useMotionValue(0.5);
    const my = useMotionValue(0.5);
    const smx = useSpring(mx, { stiffness: 60, damping: 20 });
    const smy = useSpring(my, { stiffness: 60, damping: 20 });
    const photoX = useTransform(smx, [0, 1], [-14, 14]);
    const photoY = useTransform(smy, [0, 1], [-10, 10]);
    const glowX = useTransform(smx, (v) => `${v * 100}%`);
    const glowY = useTransform(smy, (v) => `${v * 100}%`);
    const spotlight = useMotionTemplate`radial-gradient(600px circle at ${glowX} ${glowY}, rgba(99,102,241,0.12), transparent 60%)`;

    const onMove = (e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width);
        my.set((e.clientY - r.top) / r.height);
    };

    return (
        <section
            id="home"
            onPointerMove={onMove}
            className="relative isolate overflow-hidden flex items-center py-14 md:py-20 lg:min-h-[min(calc(100svh-4rem),56rem)] px-4 md:px-6"
        >
            {/* ---------- background ---------- */}
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-20 bg-[radial-gradient(circle,rgb(148_163_184/0.35)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
            />
            <motion.div aria-hidden="true" style={{ background: spotlight }} className="absolute inset-0 -z-10" />
            <motion.div
                aria-hidden="true"
                className="absolute -z-10 -top-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-indigo-200/50 blur-3xl"
                animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                aria-hidden="true"
                className="absolute -z-10 bottom-0 -left-32 w-[24rem] h-[24rem] rounded-full bg-violet-200/50 blur-3xl"
                animate={{ x: [0, 50, 0], y: [0, -20, 0] }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Floating social icons (only on wide screens, where there is room beside the content) */}
            <motion.div
                // opacity only: a transform here would break the `fixed` icons inside
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6, ease }}
            >
                <SocialLinks
                    exclude={["Email"]}
                    className="hidden xl:flex flex-col gap-4 fixed left-8 top-1/2 -translate-y-1/2 z-40"
                    linkClassName="text-slate-700 hover:text-indigo-600 transition-colors"
                />
            </motion.div>

            <div className="w-full max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-12 items-center">
                {/* ---------- text ---------- */}
                <motion.div
                    className="order-2 lg:order-1 text-center lg:text-left max-w-2xl mx-auto lg:max-w-none lg:mx-0"
                    variants={stagger(0.12, 0.2)}
                    initial="hidden"
                    animate="show"
                >
                    <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                            <span className="relative flex w-2 h-2">
                                <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                                <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
                            </span>
                            Available for work
                        </span>
                        <span className="inline-flex items-center rounded-full border border-indigo-200 bg-white/70 backdrop-blur px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-indigo-600">
                            {profile.role}
                        </span>
                    </motion.div>

                    <motion.p variants={fadeUp} className="mt-6 text-lg sm:text-xl font-medium text-slate-500">
                        Hi there, I'm
                    </motion.p>

                    {/* Each word slides up from behind a mask; last name gets the gradient */}
                    <h1 className="mt-1 text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.05]">
                        {nameWords.map((word, i) => (
                            <span key={i} className="inline-block overflow-hidden align-bottom pb-2 mr-[0.25em] last:mr-0">
                                <motion.span
                                    className={`inline-block ${
                                        i === nameWords.length - 1 && nameWords.length > 1
                                            ? "bg-linear-to-r from-indigo-600 via-violet-600 to-indigo-500 bg-clip-text text-transparent"
                                            : ""
                                    }`}
                                    variants={{
                                        hidden: { y: "110%" },
                                        show: { y: 0, transition: { duration: 0.8, ease } },
                                    }}
                                >
                                    {word}
                                </motion.span>
                            </span>
                        ))}
                    </h1>

                    <motion.p variants={fadeUp} className="mt-4 text-2xl sm:text-3xl font-bold text-slate-700">
                        I build <RotatingWord /> web apps.
                    </motion.p>

                    <motion.p
                        variants={fadeUp}
                        className="mt-5 text-base sm:text-lg text-slate-600 max-w-lg mx-auto lg:mx-0 leading-relaxed"
                    >
                        {profile.tagline}
                    </motion.p>

                    <motion.div
                        variants={fadeUp}
                        className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3"
                    >
                        <motion.a
                            href="#portfolio"
                            whileHover={{ y: -3 }}
                            whileTap={{ scale: 0.96 }}
                            className="group relative overflow-hidden inline-flex justify-center items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20"
                        >
                            <span
                                aria-hidden="true"
                                className="absolute inset-0 bg-linear-to-r from-indigo-600 to-violet-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"
                            />
                            <span className="relative">See my work</span>
                            <ArrowRight className="relative w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </motion.a>
                        <motion.a
                            href="#contact"
                            whileHover={{ y: -3 }}
                            whileTap={{ scale: 0.96 }}
                            className="group inline-flex justify-center items-center gap-2 rounded-xl border border-slate-300 bg-white/70 backdrop-blur px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-indigo-400 hover:text-indigo-600 transition-colors duration-300"
                        >
                            Let's talk
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </motion.a>
                    </motion.div>

                    {/* quick stats */}
                    <motion.div
                        variants={fadeUp}
                        className="mt-10 flex items-center justify-center lg:justify-start gap-6 sm:gap-8 divide-x divide-slate-200 [&>*:not(:first-child)]:pl-6 sm:[&>*:not(:first-child)]:pl-8"
                    >
                        <Stat value={profile.yearsOfExperience?.replace(/\s*years?/i, "+")} label="Years experience" />
                        <Stat value={profile.projectsCount} label="Projects built" />
                        <Stat value={`${techCount}+`} label="Technologies" />
                    </motion.div>

                    {/* Inline social icons for phones, tablets and laptops */}
                    <motion.div variants={fadeUp} className="mt-8">
                        <SocialLinks
                            className="flex xl:hidden justify-center lg:justify-start gap-5"
                            linkClassName="text-slate-600 hover:text-indigo-600 transition-colors"
                        />
                    </motion.div>
                </motion.div>

                {/* ---------- photo ---------- */}
                <motion.div
                    className="justify-self-center order-1 lg:order-2 relative"
                    initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 1, ease }}
                >
                    <motion.div style={{ x: photoX, y: photoY }} className="relative">
                        {/* spinning dashed ring */}
                        <div
                            aria-hidden="true"
                            className="absolute -inset-[12%] rounded-full border-2 border-dashed border-indigo-200 motion-safe:animate-[spin_40s_linear_infinite]"
                        />

                        {/* orbiting skill logos: the ring turns, each logo counter-turns to stay upright */}
                        <motion.div
                            aria-hidden="true"
                            className="absolute -inset-[12%] z-10"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                        >
                            {ORBIT.map((s, i) => {
                                const angle = (i / ORBIT.length) * Math.PI * 2;
                                return (
                                    <div
                                        key={s.name}
                                        className="absolute -translate-x-1/2 -translate-y-1/2"
                                        style={{ left: `${50 + 50 * Math.cos(angle)}%`, top: `${50 + 50 * Math.sin(angle)}%` }}
                                    >
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1, rotate: -360 }}
                                            transition={{
                                                scale: { delay: 0.8 + i * 0.1, type: "spring", stiffness: 300, damping: 15 },
                                                rotate: { duration: 40, repeat: Infinity, ease: "linear" },
                                            }}
                                            className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-white shadow-lg shadow-indigo-200/60 border border-slate-100 grid place-items-center"
                                        >
                                            <SkillIcon name={s.name} icon={s.icon} className="w-5 h-5 sm:w-6 sm:h-6" />
                                        </motion.div>
                                    </div>
                                );
                            })}
                        </motion.div>

                        {/* glow behind photo */}
                        <div aria-hidden="true" className="absolute inset-4 rounded-full bg-linear-to-br from-indigo-400 to-violet-400 blur-2xl opacity-40" />

                        {/* gentle float + shape-shifting frame */}
                        <motion.div
                            animate={{ y: [0, -12, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="relative"
                        >
                            <motion.div
                                className="w-56 h-64 sm:w-64 sm:h-72 md:w-72 md:h-80 lg:w-80 lg:h-96 bg-indigo-100 overflow-hidden border-4 border-white shadow-2xl shadow-indigo-300/50"
                                style={{ borderRadius: blobs[0] }}
                                animate={{ borderRadius: blobs }}
                                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <SmartImage
                                    src={profile.profileImage}
                                    alt={profile.name}
                                    fallbackText="Add public/profile.jpg"
                                    className="w-full h-full object-cover"
                                />
                            </motion.div>
                        </motion.div>

                        {/* current role card */}
                        {currentCompany && (
                            <motion.div
                                className="absolute z-20 -bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:-right-6 sm:translate-x-0 flex items-center gap-3 rounded-2xl bg-white/90 backdrop-blur border border-slate-100 px-4 py-3 shadow-xl whitespace-nowrap"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.4, duration: 0.6, ease }}
                            >
                                <span className="w-9 h-9 rounded-xl bg-linear-to-br from-indigo-500 to-violet-500 grid place-items-center text-xs font-bold text-white">
                                    {currentCompany.slice(0, 2).toUpperCase()}
                                </span>
                                <span className="text-left">
                                    <span className="block text-[11px] uppercase tracking-wider text-slate-400">Currently at</span>
                                    <span className="block text-sm font-bold text-slate-800">{currentCompany}</span>
                                </span>
                            </motion.div>
                        )}
                    </motion.div>
                </motion.div>
            </div>

            {/* scroll hint */}
            <motion.a
                href="#skills"
                aria-label="Scroll to skills"
                className="hidden lg:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-400 hover:text-indigo-600 transition-colors"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
            >
                <span className="w-6 h-10 rounded-full border-2 border-current flex justify-center pt-1.5">
                    <motion.span
                        className="w-1 h-2 rounded-full bg-current"
                        animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    />
                </span>
                Scroll
            </motion.a>
        </section>
    );
};

export default Hero;
