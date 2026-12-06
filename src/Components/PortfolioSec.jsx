import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "./SocialLinks";
import { profile, projects } from "../data/portfolio";
import SmartImage from "./SmartImage";
import SectionHeader from "./SectionHeader";
import SkillIcon from "./SkillIcon";
import { ease } from "./motionPresets";

// Tech can be a plain string ("React") or an object ({ name: "HTML", icon: "html5" })
const techName = (t) => (typeof t === "string" ? t : t.name);

// Hides placeholder links like "http://" or ""
const isRealUrl = (url) => /^https?:\/\/[^/]+\.[^/]+/.test(url ?? "");

const hostOf = (url) => {
    try {
        return new URL(url).hostname;
    } catch {
        return "coming-soon.dev";
    }
};

// Each card gets its own soft tint so the stack reads as separate layers
const tints = [
    "from-indigo-50 to-white",
    "from-violet-50 to-white",
    "from-sky-50 to-white",
    "from-slate-100 to-white",
];

// Screenshot inside a little browser window
const BrowserFrame = ({ project, imageScale }) => {
    const live = isRealUrl(project.live) ? project.live : null;
    const Wrapper = live ? "a" : "div";

    return (
        <Wrapper
            {...(live && { href: live, target: "_blank", rel: "noopener noreferrer", "aria-label": `Open ${project.title} live site` })}
            className="group relative block rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-300/40 overflow-hidden"
        >
            <div className="flex items-center gap-3 px-4 py-2 border-b border-slate-100 bg-slate-50">
                <div className="flex gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="flex-1 min-w-0 truncate rounded-md bg-white border border-slate-200 px-3 py-0.5 text-center text-[11px] text-slate-500">
                    {hostOf(project.live)}
                </div>
            </div>

            <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
                {/* image settles from zoomed-in as the card scrolls into place */}
                <motion.div style={{ scale: imageScale }} className="w-full h-full">
                    <SmartImage
                        src={project.image}
                        alt={`${project.title} screenshot`}
                        fallbackText="Add project screenshot"
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                </motion.div>

                {live && (
                    <div className="absolute inset-0 grid place-items-center bg-slate-900/0 group-hover:bg-slate-900/40 transition-colors duration-500">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-xl opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                            Visit site <ArrowUpRight className="w-4 h-4" />
                        </span>
                    </div>
                )}
            </div>
        </Wrapper>
    );
};

// One sticky card. While later cards slide over it, it shrinks a little and dims.
const StackCard = ({ project, index, total, progress }) => {
    const cardRef = useRef(null);

    // 1) this card arriving: zoomed screenshot settles
    const { scrollYProgress: arrive } = useScroll({ target: cardRef, offset: ["start end", "start start"] });
    const imageScale = useTransform(arrive, [0, 1], [1.25, 1]);

    // 2) later cards covering it: scale down + dim (the last card never shrinks)
    const start = index / total;
    const targetScale = 1 - (total - 1 - index) * 0.05;
    const scale = useTransform(progress, [start, 1], [1, targetScale]);
    const dim = useTransform(progress, [start, 1], [0, (total - 1 - index) * 0.12]);

    const live = isRealUrl(project.live) ? project.live : null;
    // GitHub: the project's own repo if given, otherwise your GitHub profile
    const repo = isRealUrl(project.code) && project.code !== project.live ? project.code : null;
    const github = repo || (isRealUrl(profile.github) ? profile.github : null);
    const number = String(index + 1).padStart(2, "0");

    return (
        <div ref={cardRef} className="sticky top-20 sm:top-24 pb-6 sm:pb-8">
            <motion.article
                // each card sits a bit lower than the last so earlier cards peek out on top
                style={{ scale, "--i": index }}
                className={`relative top-[calc(var(--i)*14px)] sm:top-[calc(var(--i)*28px)] w-full origin-top rounded- 4xl border border-slate-200 bg-linear-to-br ${tints[index % tints.length]} p-5 sm:p-8 lg:p-10 shadow-[0_-10px_40px_-15px_rgba(15,23,42,0.25)] overflow-hidden`}
            >
                {/* darkens as the card gets buried */}
                <motion.div
                    aria-hidden="true"
                    style={{ opacity: dim }}
                    className="pointer-events-none absolute inset-0 z-10 bg-slate-900"
                />

                <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                    <div className="lg:col-span-5 lg:order-1 order-2 relative">
                        {/* big outlined number */}
                        <span
                            aria-hidden="true"
                            className="pointer-events-none select-none absolute -top-6 right-0 text-[5rem] sm:text-[7rem] font-black leading-none text-transparent [-webkit-text-stroke:1.5px_rgb(199_210_254)]"
                        >
                            {number}
                        </span>

                        <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
                            {index === 0 ? "Featured project" : `Project ${number}`} · {number}/{String(total).padStart(2, "0")}
                        </p>
                        <h3 className="relative mt-2 text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800">
                            {project.title.trim()}
                        </h3>
                        <p className="relative mt-3 sm:mt-4 text-sm sm:text-base text-slate-600 leading-relaxed line-clamp-3 sm:line-clamp-none">
                            {project.description}
                        </p>

                        {project.tech?.length > 0 && (
                            <ul className="relative mt-4 sm:mt-5 flex flex-wrap gap-2">
                                {project.tech.map((t) => (
                                    <li
                                        key={techName(t)}
                                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                                    >
                                        <SkillIcon name={techName(t)} icon={t.icon} className="w-3.5 h-3.5" showFallback={false} />
                                        {techName(t)}
                                    </li>
                                ))}
                            </ul>
                        )}

                        {(live || github) && (
                            <div className="relative mt-5 sm:mt-6 flex flex-wrap gap-3">
                                {live && (
                                    <motion.a
                                        href={live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ y: -2 }}
                                        whileTap={{ scale: 0.97 }}
                                        className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-600 transition-colors"
                                    >
                                        Live demo
                                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </motion.a>
                                )}
                                {github && (
                                    <motion.a
                                        href={github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ y: -2 }}
                                        whileTap={{ scale: 0.97 }}
                                        className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-indigo-400 hover:text-indigo-600 transition-colors"
                                    >
                                        <GithubIcon className="w-4 h-4" /> {repo ? "Source code" : "GitHub"}
                                    </motion.a>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="lg:col-span-7 lg:order-2 order-1">
                        <BrowserFrame project={project} imageScale={imageScale} />
                    </div>
                </div>
            </motion.article>
        </div>
    );
};

const PortfolioSec = () => {
    const stackRef = useRef(null);
    // 0 when the first card pins, 1 when the last one does
    const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });

    return (
        <section id="portfolio" className="relative bg-white py-16 md:py-20">
            <div className="max-w-6xl mx-auto px-4 md:px-6">
                <SectionHeader title="Portfolio" subtitle="Things I've built recently" />

                <div ref={stackRef} className="relative">
                    {projects.map((project, i) => (
                        <StackCard
                            key={project.title}
                            project={project}
                            index={i}
                            total={projects.length}
                            progress={scrollYProgress}
                        />
                    ))}
                </div>

                {isRealUrl(profile.github) && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease }}
                        className="mt-6 text-center"
                    >
                        <a
                            href={profile.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 text-slate-700 font-semibold hover:text-indigo-600 transition-colors"
                        >
                            See more on GitHub
                            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                    </motion.div>
                )}
            </div>
        </section>
    );
};

export default PortfolioSec;
