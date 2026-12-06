import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { AwardIcon, BriefcaseBusiness, Layers, Download, Gauge, Sparkles, Wrench, MapPin, Building2, ArrowRight } from "lucide-react";
import InfoCard from "./InfoCard";
import { ease, fadeUp, stagger } from "./motionPresets";
import SmartImage from "./SmartImage";
import SectionHeader from "./SectionHeader";
import { profile, experience, skills } from "../data/portfolio";

const firstName = profile.name.split(" ")[0];
const techCount = skills.reduce((n, g) => n + g.items.length, 0);
// "VERIDAQ — Remote, Lagos State" -> "VERIDAQ"
const currentCompany = experience[0]?.company?.split("—")[0].trim();

// What I care about — mirrors the about text in portfolio.js
const strengths = [
    { Icon: Sparkles, title: "Interfaces that feel right", text: "Buttons that respond, layouts that don't jump, details that hold up on any screen." },
    { Icon: Gauge, title: "Fast by default", text: "Lean bundles, quick loads and pages that work well on slow networks." },
    { Icon: Wrench, title: "Code people can maintain", text: "Clear components and structure the next developer can pick up." },
];

// Text running around a circle, slowly spinning
const SpinningBadge = () => (
    <div className="absolute -bottom-8 -right-4 sm:-right-8 w-28 h-28 sm:w-32 sm:h-32 z-20">
        <div className="relative w-full h-full rounded-full bg-slate-900 text-white shadow-2xl shadow-indigo-500/30 grid place-items-center">
            <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full motion-safe:animate-[spin_14s_linear_infinite]" aria-hidden="true">
                <defs>
                    <path id="about-circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
                </defs>
                <text className="fill-white text-[9.5px] font-semibold uppercase tracking-[0.22em]">
                    <textPath href="#about-circle">Open to work • Let's build •</textPath>
                </text>
            </svg>
            <ArrowRight className="w-6 h-6 -rotate-45 text-indigo-300" />
        </div>
    </div>
);

const Chip = ({ Icon, children, className, delay }) => (
    <motion.div
        className={`absolute z-20 flex items-center gap-2 rounded-2xl border border-slate-100 bg-white/90 backdrop-blur px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 shadow-xl ${className}`}
        initial={{ opacity: 0, scale: 0.6 }}
        whileInView={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
        viewport={{ once: true }}
        transition={{
            opacity: { delay, duration: 0.4 },
            scale: { delay, type: "spring", stiffness: 300, damping: 18 },
            y: { delay: delay + 0.5, duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
    >
        <span className="w-7 h-7 rounded-lg bg-indigo-50 grid place-items-center">
            <Icon className="w-4 h-4 text-indigo-600" />
        </span>
        {children}
    </motion.div>
);

const AboutSec = () => {
    // Watch an unclipped wrapper: a fully clipped element never counts as "in view"
    const photoRef = useRef(null);
    const photoInView = useInView(photoRef, { once: true, amount: 0.3 });

    return (
        <section id="about" className="relative overflow-hidden py-16 md:py-24 bg-white">
            <div aria-hidden="true" className="absolute -top-20 -left-40 w-[30rem] h-[30rem] rounded-full bg-indigo-100/60 blur-3xl" />
            <div aria-hidden="true" className="absolute bottom-0 -right-40 w-[26rem] h-[26rem] rounded-full bg-violet-100/50 blur-3xl" />

            <div className="relative max-w-6xl mx-auto px-4 md:px-6">
                <SectionHeader title="About Me" subtitle="Get to know me" />

                <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-14 lg:gap-16 items-center">
                    {/* ---------- Photo ---------- */}
                    <div ref={photoRef} className="relative w-full max-w-sm mx-auto lg:max-w-none">
                        {/* offset gradient frame behind the photo */}
                        <motion.div
                            aria-hidden="true"
                            className="absolute inset-0 rounded-[2rem] bg-linear-to-br from-indigo-500 to-violet-500"
                            initial={{ x: 0, y: 0, rotate: 0 }}
                            animate={photoInView ? { x: 16, y: 16, rotate: 3 } : undefined}
                            transition={{ duration: 1, ease, delay: 0.6 }}
                        />
                        {/* dotted pattern peeking out top-left */}
                        <div
                            aria-hidden="true"
                            className="absolute -top-6 -left-6 w-28 h-28 bg-[radial-gradient(circle,rgb(129_140_248)_1.5px,transparent_1.5px)] [background-size:12px_12px] opacity-70"
                        />

                        <motion.div
                            className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl bg-slate-100"
                            initial={{ clipPath: "inset(100% 0% 0% 0% round 2rem)" }}
                            animate={photoInView ? { clipPath: "inset(0% 0% 0% 0% round 2rem)" } : undefined}
                            transition={{ duration: 1.1, ease }}
                        >
                            <motion.div
                                className="w-full h-full"
                                initial={{ scale: 1.25 }}
                                animate={photoInView ? { scale: 1 } : undefined}
                                transition={{ duration: 1.4, ease }}
                            >
                                <SmartImage
                                    src={profile.aboutImage}
                                    alt={`About ${profile.name}`}
                                    fallbackText="Add public/about.jpg"
                                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                                />
                            </motion.div>
                        </motion.div>

                        {currentCompany && (
                            <Chip Icon={Building2} className="top-8 -left-4 sm:-left-10" delay={1}>
                                Currently @ {currentCompany}
                            </Chip>
                        )}
                        <Chip Icon={MapPin} className="bottom-24 -left-4 sm:-left-8" delay={1.2}>
                            Lagos, Nigeria
                        </Chip>
                        <SpinningBadge />
                    </div>

                    {/* ---------- Text ---------- */}
                    <motion.div
                        className="text-center lg:text-left"
                        variants={stagger(0.1, 0.1)}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                    >
                        <motion.p variants={fadeUp} className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                            Hi, I'm {firstName}
                        </motion.p>
                        <motion.h3 variants={fadeUp} className="mt-3 text-3xl sm:text-4xl font-bold leading-tight text-slate-800">
                            I turn ideas into{" "}
                            <span className="relative whitespace-nowrap">
                                <span className="bg-linear-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
                                    web experiences
                                </span>
                                {/* hand-drawn underline */}
                                <motion.svg
                                    viewBox="0 0 200 12"
                                    className="absolute -bottom-2 left-0 w-full h-3 text-indigo-300"
                                    aria-hidden="true"
                                    preserveAspectRatio="none"
                                >
                                    <motion.path
                                        d="M2 9 C 50 2, 150 2, 198 8"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="4"
                                        strokeLinecap="round"
                                        variants={{
                                            hidden: { pathLength: 0 },
                                            show: { pathLength: 1, transition: { duration: 0.9, ease, delay: 0.5 } },
                                        }}
                                    />
                                </motion.svg>
                            </span>{" "}
                            people enjoy using.
                        </motion.h3>

                        <motion.p variants={fadeUp} className="mt-6 text-slate-600 leading-relaxed">
                            {profile.about}
                        </motion.p>

                        {/* Stats */}
                        <motion.div variants={fadeUp} className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
                            <InfoCard icon={<AwardIcon className="w-4 h-4 text-indigo-600" />} title="Experience" text={profile.yearsOfExperience} />
                            <InfoCard icon={<BriefcaseBusiness className="w-4 h-4 text-indigo-600" />} title="Projects done" text={profile.projectsCount} />
                            <InfoCard icon={<Layers className="w-4 h-4 text-indigo-600" />} title="Technologies" text={`${techCount}+`} />
                        </motion.div>

                        {/* Strengths */}
                        <motion.ul variants={fadeUp} className="mt-8 grid sm:grid-cols-3 gap-3 text-left">
                            {strengths.map(({ Icon, title, text }) => (
                                <li
                                    key={title}
                                    className="group rounded-2xl border border-slate-100 bg-slate-50/60 p-4 hover:bg-white hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/50 transition-all duration-300"
                                >
                                    <Icon className="w-5 h-5 text-indigo-600 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6" />
                                    <h4 className="mt-2 text-sm font-bold text-slate-800">{title}</h4>
                                    <p className="mt-1 text-xs leading-relaxed text-slate-500">{text}</p>
                                </li>
                            ))}
                        </motion.ul>

                        {/* Actions */}
                        <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3 justify-center lg:justify-start">
                            {profile.cv && (
                                <motion.a
                                    whileHover={{ y: -3 }}
                                    whileTap={{ scale: 0.96 }}
                                    href={encodeURI(profile.cv)}
                                    download
                                    className="group inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-5 py-2.5 text-sm font-semibold rounded-xl hover:bg-indigo-600 shadow-lg shadow-slate-900/20 transition-colors"
                                >
                                    Download CV
                                    <Download className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
                                </motion.a>
                            )}
                            <motion.a
                                whileHover={{ y: -3 }}
                                whileTap={{ scale: 0.96 }}
                                href="#contact"
                                className="group inline-flex items-center justify-center gap-2 border border-slate-300 text-slate-800 px-5 py-2.5 text-sm font-semibold rounded-xl hover:border-indigo-400 hover:text-indigo-600 transition-colors"
                            >
                                Let's talk
                                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </motion.a>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default AboutSec;
