import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import { CodeXml, Monitor, Server } from "lucide-react";
import SkillIcon from "./SkillIcon";
import { stagger } from "./motionPresets";

// Picks a header icon from the group title ("Frontend ..." / "Backend ...")
const GroupIcon = ({ title, className }) => {
    const t = title.toLowerCase();
    if (t.includes("front")) return <Monitor className={className} />;
    if (t.includes("back")) return <Server className={className} />;
    return <CodeXml className={className} />;
};

const tile = {
    hidden: { opacity: 0, y: 16, scale: 0.9 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 20 } },
};

const SkillCard = ({ title, items }) => {
    // Spotlight: a glow on the border that follows the mouse
    const mx = useMotionValue(-500);
    const my = useMotionValue(-500);
    const borderGlow = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, rgba(99,102,241,0.55), transparent 70%)`;
    const innerGlow = useMotionTemplate`radial-gradient(400px circle at ${mx}px ${my}px, rgba(99,102,241,0.06), transparent 70%)`;

    const onMove = (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
    };
    const onLeave = () => {
        mx.set(-500);
        my.set(-500);
    };

    return (
        <div
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            className="group relative h-full rounded-3xl p-px bg-slate-200/70"
        >
            {/* glowing border */}
            <motion.div
                aria-hidden="true"
                style={{ background: borderGlow }}
                className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />

            <div className="relative h-full rounded-[calc(1.5rem-1px)] bg-white p-6 sm:p-8 overflow-hidden">
                <motion.div
                    aria-hidden="true"
                    style={{ background: innerGlow }}
                    className="pointer-events-none absolute inset-0"
                />

                {/* Header */}
                <div className="relative flex items-center gap-4 mb-6 sm:mb-8">
                    <motion.div
                        whileHover={{ rotate: -8, scale: 1.08 }}
                        className="w-12 h-12 shrink-0 rounded-2xl bg-linear-to-br from-indigo-500 to-violet-500 text-white grid place-items-center shadow-lg shadow-indigo-500/30"
                    >
                        <GroupIcon title={title} className="w-6 h-6" />
                    </motion.div>
                    <div className="min-w-0">
                        <h3 className="font-bold text-lg text-slate-800">{title}</h3>
                        <p className="text-sm text-slate-500">
                            {items.length} {items.length === 1 ? "technology" : "technologies"}
                        </p>
                    </div>
                </div>

                {/* Skill tiles */}
                <motion.ul
                    className="relative grid grid-cols-2 gap-3"
                    variants={stagger(0.07, 0.15)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                >
                    {items.map((skill) => (
                        <motion.li
                            key={skill.name}
                            variants={tile}
                            whileHover={{ y: -4 }}
                            className="group/tile flex items-center gap-3 min-w-0 rounded-2xl border border-slate-100 bg-slate-50/70 p-3 hover:bg-white hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/60 transition-[background-color,border-color,box-shadow] duration-300"
                        >
                            <div className="w-10 h-10 shrink-0 rounded-xl bg-white border border-slate-100 grid place-items-center shadow-sm transition-transform duration-300 group-hover/tile:scale-110 group-hover/tile:-rotate-6">
                                <SkillIcon name={skill.name} icon={skill.icon} className="w-5 h-5" />
                            </div>
                            <div className="min-w-0">
                                <div className="font-semibold text-sm text-slate-800 truncate">{skill.name}</div>
                                {skill.level && (
                                    <span className="mt-0.5 inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-600">
                                        {skill.level}
                                    </span>
                                )}
                            </div>
                        </motion.li>
                    ))}
                </motion.ul>
            </div>
        </div>
    );
};

export default SkillCard;
