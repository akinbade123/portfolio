import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { BriefcaseBusiness, Calendar, Check, Clock, MapPin } from "lucide-react";
import { experience, profile } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import SkillIcon from "./SkillIcon";
import { ease } from "./motionPresets";

// ---------- helpers (work from the plain text in portfolio.js) ----------

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

// "August 2024" -> { y: 2024, m: 7 }, "2024" -> { y: 2024, m: null }, "Present" -> now
const parseDate = (text) => {
    const t = text.trim().toLowerCase();
    if (t.startsWith("present") || t.startsWith("now")) {
        const d = new Date();
        return { y: d.getFullYear(), m: d.getMonth() };
    }
    const year = /(\d{4})/.exec(t);
    if (!year) return null;
    const m = MONTHS.findIndex((name) => t.includes(name));
    return { y: Number(year[1]), m: m === -1 ? null : m };
};

// "August 2024 – December 2024" -> "5 mos". Only when the start month is known.
const duration = (period) => {
    const [from, to] = period.split(/[–—-]/).map((s) => s && parseDate(s));
    if (!from || !to || from.m === null) return null;
    const months = (to.y - from.y) * 12 + ((to.m ?? 11) - from.m) + 1;
    if (months <= 0) return null;
    const y = Math.floor(months / 12);
    const m = months % 12;
    return [y && `${y} yr${y > 1 ? "s" : ""}`, m && `${m} mo${m > 1 ? "s" : ""}`].filter(Boolean).join(" ");
};

// "VERIDAQ — Remote, Lagos State" -> { name: "VERIDAQ", location: "Remote, Lagos State" }
const splitCompany = (company = "") => {
    const [name, ...rest] = company.split("—");
    return { name: name.trim(), location: rest.join("—").trim() };
};

const initials = (name) =>
    name
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

// ---------- card ----------

const Pill = ({ Icon, children }) => (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600">
        <Icon className="w-3.5 h-3.5 text-indigo-500" />
        {children}
    </span>
);

const JobCard = ({ job, left }) => {
    const { name, location } = splitCompany(job.company);
    const current = /present|now/i.test(job.period);
    const length = duration(job.period);

    // spotlight that follows the mouse
    const mx = useMotionValue(-400);
    const my = useMotionValue(-400);
    const spotlight = useMotionTemplate`radial-gradient(300px circle at ${mx}px ${my}px, rgba(99,102,241,0.08), transparent 70%)`;

    return (
        <motion.div
            onPointerMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                mx.set(e.clientX - r.left);
                my.set(e.clientY - r.top);
            }}
            onPointerLeave={() => {
                mx.set(-400);
                my.set(-400);
            }}
            initial={{ opacity: 0, x: left ? -50 : 50, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 text-left shadow-sm hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/60 transition-[border-color,box-shadow] duration-300"
        >
            <motion.div aria-hidden="true" style={{ background: spotlight }} className="pointer-events-none absolute inset-0" />

            <div className="relative flex items-start gap-4">
                {/* company "logo" from initials */}
                <div className="w-12 h-12 shrink-0 rounded-2xl bg-linear-to-br from-indigo-500 to-violet-500 grid place-items-center text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    {initials(name || job.role)}
                </div>

                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg sm:text-xl font-bold text-slate-800">{job.role}</h3>
                        {current && (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                                <span className="relative flex w-1.5 h-1.5">
                                    <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                                    <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                </span>
                                Current
                            </span>
                        )}
                    </div>
                    {name && <p className="mt-0.5 font-medium text-indigo-600">{name}</p>}
                </div>
            </div>

            <div className="relative mt-4 flex flex-wrap gap-2">
                <Pill Icon={Calendar}>{job.period}</Pill>
                {length && <Pill Icon={Clock}>{length}</Pill>}
                {location && <Pill Icon={MapPin}>{location}</Pill>}
            </div>

            {/* Optional extras — add these fields to a job in portfolio.js */}
            {job.description && <p className="relative mt-4 text-sm leading-relaxed text-slate-600">{job.description}</p>}

            {job.highlights?.length > 0 && (
                <ul className="relative mt-4 space-y-2">
                    {job.highlights.map((h) => (
                        <li key={h} className="flex gap-2 text-sm text-slate-600">
                            <Check className="w-4 h-4 mt-0.5 shrink-0 text-emerald-500" />
                            {h}
                        </li>
                    ))}
                </ul>
            )}

            {job.tech?.length > 0 && (
                <div className="relative mt-4 flex flex-wrap gap-2">
                    {job.tech.map((t) => (
                        <span key={t} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700">
                            <SkillIcon name={t} className="w-3.5 h-3.5" showFallback={false} />
                            {t}
                        </span>
                    ))}
                </div>
            )}
        </motion.div>
    );
};

// ---------- section ----------

// Timeline: single column on mobile, alternating left/right on desktop.
// The glowing line fills in as you scroll, with a light travelling at its tip.
const Expert = () => {
    const timelineRef = useRef(null);
    const { scrollYProgress } = useScroll({ target: timelineRef, offset: ["start 75%", "end 50%"] });
    const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
    const tipTop = useTransform(fill, (v) => `${v * 100}%`);
    const tipOpacity = useTransform(fill, [0, 0.02, 0.98, 1], [0, 1, 1, 0]);

    return (
        <section id="experience" className="relative overflow-hidden bg-slate-50 py-16 md:py-24 px-4 md:px-6">
            {/* background: grid + glows */}
            <div
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(rgb(148_163_184/0.15)_1px,transparent_1px),linear-gradient(90deg,rgb(148_163_184/0.15)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
            />
            <div aria-hidden="true" className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-indigo-200/40 blur-3xl" />
            <div aria-hidden="true" className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full bg-violet-200/40 blur-3xl" />

            <div className="relative max-w-5xl mx-auto">
                <SectionHeader title="Experience" subtitle="Where I've been building" />

                <motion.div
                    className="flex justify-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                >
                    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm">
                        <BriefcaseBusiness className="w-4 h-4 text-indigo-600" />
                        {experience.length} {experience.length === 1 ? "role" : "roles"}
                        {profile.yearsOfExperience && (
                            <>
                                <span className="text-slate-300">·</span>
                                {profile.yearsOfExperience} in the industry
                            </>
                        )}
                    </span>
                </motion.div>

                <div ref={timelineRef} className="relative mt-12 md:mt-16">
                    {/* track, glowing fill, travelling light */}
                    <div className="absolute left-5 md:left-1/2 top-0 h-full w-0.5 bg-slate-200 md:-translate-x-1/2" />
                    <motion.div
                        style={{ scaleY: fill }}
                        className="absolute left-5 md:left-1/2 top-0 h-full w-0.5 bg-linear-to-b from-indigo-500 via-violet-500 to-indigo-500 md:-translate-x-1/2 origin-top shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                    />
                    <motion.div
                        aria-hidden="true"
                        style={{ top: tipTop, opacity: tipOpacity }}
                        className="absolute left-5 md:left-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500 ring-4 ring-white shadow-[0_0_16px_4px_rgba(99,102,241,0.6)]"
                    />

                    {experience.map((job, i) => {
                        const left = i % 2 === 0;
                        return (
                            <div key={job.role + job.period} className="relative mb-10 md:mb-14 last:mb-0 md:flex md:items-center">
                                {/* marker: lights up when reached */}
                                <div className="absolute left-5 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10">
                                    <motion.div
                                        className="w-5 h-5 rounded-full border-2 grid place-items-center bg-white"
                                        initial={{ scale: 0, borderColor: "rgba(203,213,225,1)" }}
                                        whileInView={{ scale: 1, borderColor: "rgba(99,102,241,1)" }}
                                        viewport={{ once: true, margin: "0px 0px -40% 0px" }}
                                        transition={{ type: "spring", stiffness: 400, damping: 15 }}
                                    >
                                        <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
                                    </motion.div>
                                </div>

                                {/* connector from the line to the card (desktop) */}
                                <motion.div
                                    aria-hidden="true"
                                    className={`hidden md:block absolute top-1/2 h-px w-10 bg-linear-to-r ${
                                        left ? "right-1/2 mr-3 from-transparent to-indigo-300" : "left-1/2 ml-3 from-indigo-300 to-transparent"
                                    } ${left ? "origin-right" : "origin-left"}`}
                                    initial={{ scaleX: 0 }}
                                    whileInView={{ scaleX: 1 }}
                                    viewport={{ once: true, margin: "0px 0px -40% 0px" }}
                                    transition={{ duration: 0.5, ease, delay: 0.2 }}
                                />

                                <div className={`pl-12 md:pl-0 md:w-1/2 ${left ? "md:pr-14" : "md:ml-auto md:pl-14"}`}>
                                    <JobCard job={job} left={left} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Expert;
