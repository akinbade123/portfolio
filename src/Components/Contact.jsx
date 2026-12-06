import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, Send } from "lucide-react";
import { profile } from "../data/portfolio";
import SectionHeader from "./SectionHeader";
import SocialLinks from "./SocialLinks";
import { ease } from "./motionPresets";

const TOPICS = ["New website", "Frontend role", "Freelance project", "Just saying hi"];
const MESSAGE_MAX = 1000;

const whatsappLink = profile.whatsapp && `https://wa.me/${profile.whatsapp.replace(/\D/g, "")}`;

// Input whose label sits inside the box and floats up on focus / when filled.
const Field = ({ id, label, as = "input", ...props }) => {
    const Tag = as;
    return (
        <div className="relative">
            <Tag
                id={id}
                name={id}
                placeholder=" "
                className="peer block w-full rounded-2xl border border-slate-200 bg-white px-4 pt-6 pb-2 text-slate-900 shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 resize-none"
                {...props}
            />
            <label
                htmlFor={id}
                className="pointer-events-none absolute left-4 top-2 text-xs font-medium text-slate-500 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-indigo-600"
            >
                {label}
            </label>
        </div>
    );
};

// Contact option tile on the gradient panel
const Method = ({ href, Icon, title, value, external, action }) => (
    <motion.div
        whileHover={{ x: 4 }}
        className="group flex items-center gap-4 rounded-2xl bg-white/10 border border-white/15 p-4 backdrop-blur hover:bg-white/15 transition-colors"
    >
        <a
            href={href}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            className="flex flex-1 min-w-0 items-center gap-4"
        >
            <span className="w-11 h-11 shrink-0 rounded-xl bg-white text-indigo-600 grid place-items-center shadow-lg">
                <Icon className="w-5 h-5" />
            </span>
            <span className="min-w-0">
                <span className="block text-xs uppercase tracking-wider text-indigo-100/80">{title}</span>
                <span className="block font-semibold text-white break-all">{value}</span>
            </span>
        </a>
        {action}
    </motion.div>
);

const Contact = () => {
    const [form, setForm] = useState({ name: "", email: "", message: "" });
    const [topic, setTopic] = useState(TOPICS[0]);
    const [status, setStatus] = useState("idle"); // idle | sending | sent
    const [copied, setCopied] = useState(false);
    const timers = useRef([]);

    useEffect(() => () => timers.current.forEach(clearTimeout), []);
    const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            later(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
    };

    // Opens the visitor's email app with the message pre-filled.
    const handleSubmit = (e) => {
        e.preventDefault();
        const subject = encodeURIComponent(`${topic} — message from ${form.name}`);
        const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
        setStatus("sending");
        later(() => {
            window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
            setStatus("sent");
        }, 600);
    };

    return (
        <section id="contact" className="relative overflow-hidden bg-white py-16 md:py-24 px-4 md:px-6">
            <div aria-hidden="true" className="absolute -top-32 right-0 w-[30rem] h-[30rem] rounded-full bg-indigo-100/70 blur-3xl" />
            <div aria-hidden="true" className="absolute bottom-0 -left-32 w-[26rem] h-[26rem] rounded-full bg-violet-100/60 blur-3xl" />

            <div className="relative max-w-6xl mx-auto">
                <SectionHeader title="Let's work together" subtitle="Have a project in mind or just want to chat? Drop me a message." />

                <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-6 lg:gap-8">
                    {/* ---------- Info panel ---------- */}
                    <motion.aside
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, ease }}
                        className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-indigo-600 via-indigo-600 to-violet-600 p-6 sm:p-8 text-white shadow-2xl shadow-indigo-500/30"
                    >
                        {/* decorative rings */}
                        <motion.div
                            aria-hidden="true"
                            className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full border-[40px] border-white/10"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                        />
                        <div aria-hidden="true" className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />

                        <div className="relative flex h-full flex-col">
                            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                                <span className="relative flex w-2 h-2">
                                    <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-300 opacity-75 animate-ping" />
                                    <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-400" />
                                </span>
                                Open to new opportunities
                            </p>

                            <h3 className="mt-5 text-2xl sm:text-3xl font-bold leading-tight">
                                Got an idea? <br />
                                Let's make it real.
                            </h3>
                            <p className="mt-3 text-indigo-100 leading-relaxed">
                                Whether it's a full product, a landing page or a role on your team, tell me a bit about it and
                                I'll get back to you.
                            </p>

                            <div className="mt-8 space-y-3">
                                <Method
                                    href={`mailto:${profile.email}`}
                                    Icon={Mail}
                                    title="Email"
                                    value={profile.email}
                                    action={
                                        <button
                                            type="button"
                                            onClick={copyEmail}
                                            aria-label="Copy email address"
                                            className="relative w-9 h-9 shrink-0 rounded-lg bg-white/10 hover:bg-white/25 grid place-items-center transition-colors"
                                        >
                                            <AnimatePresence mode="wait" initial={false}>
                                                <motion.span
                                                    key={copied ? "y" : "n"}
                                                    initial={{ scale: 0.5, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    exit={{ scale: 0.5, opacity: 0 }}
                                                    transition={{ duration: 0.15 }}
                                                >
                                                    {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                                                </motion.span>
                                            </AnimatePresence>
                                            <span className="sr-only" aria-live="polite">{copied ? "Copied" : ""}</span>
                                        </button>
                                    }
                                />
                                {whatsappLink && (
                                    <Method
                                        href={whatsappLink}
                                        external
                                        Icon={MessageCircle}
                                        title="WhatsApp"
                                        value={profile.whatsapp}
                                        action={<ArrowUpRight className="w-5 h-5 shrink-0 text-indigo-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
                                    />
                                )}
                            </div>

                            <div className="mt-auto pt-8">
                                <SocialLinks
                                    className="flex gap-3"
                                    linkClassName="p-2.5 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white hover:text-indigo-600 transition-colors"
                                    iconClassName="w-4 h-4"
                                />
                            </div>
                        </div>
                    </motion.aside>

                    {/* ---------- Form ---------- */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, ease, delay: 0.1 }}
                        className="relative rounded-[2rem] border border-slate-200 bg-slate-50/80 backdrop-blur p-6 sm:p-8 shadow-xl shadow-slate-200/50"
                    >
                        <AnimatePresence mode="wait">
                            {status === "sent" ? (
                                <motion.div
                                    key="sent"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="flex h-full min-h-[24rem] flex-col items-center justify-center text-center"
                                >
                                    <motion.div
                                        initial={{ scale: 0, rotate: -45 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        transition={{ type: "spring", stiffness: 260, damping: 15, delay: 0.1 }}
                                        className="w-16 h-16 rounded-full bg-linear-to-br from-indigo-500 to-violet-500 grid place-items-center shadow-xl shadow-indigo-500/30"
                                    >
                                        <Check className="w-8 h-8 text-white" />
                                    </motion.div>
                                    <h3 className="mt-6 text-2xl font-bold text-slate-800">Almost there!</h3>
                                    <p className="mt-2 max-w-sm text-slate-600">
                                        Your email app should have opened with the message ready. Just hit send there. If nothing opened,
                                        write to me at{" "}
                                        <a href={`mailto:${profile.email}`} className="font-semibold text-indigo-600 hover:underline break-all">
                                            {profile.email}
                                        </a>
                                        .
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setStatus("idle")}
                                        className="mt-6 text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
                                    >
                                        ← Back to the form
                                    </button>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key="form"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, scale: 0.98 }}
                                    onSubmit={handleSubmit}
                                    className="space-y-5"
                                >
                                    {/* Topic chips */}
                                    <fieldset>
                                        <legend className="mb-3 text-sm font-semibold text-slate-700">What's this about?</legend>
                                        <div className="flex flex-wrap gap-2">
                                            {TOPICS.map((t) => {
                                                const selected = topic === t;
                                                return (
                                                    <button
                                                        key={t}
                                                        type="button"
                                                        aria-pressed={selected}
                                                        onClick={() => setTopic(t)}
                                                        className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                                                            selected ? "text-white" : "bg-white border border-slate-200 text-slate-600 hover:border-indigo-300 hover:text-indigo-600"
                                                        }`}
                                                    >
                                                        {selected && (
                                                            <motion.span
                                                                layoutId="topic-pill"
                                                                className="absolute inset-0 rounded-full bg-linear-to-r from-indigo-600 to-violet-600 shadow-md shadow-indigo-500/30"
                                                                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                                            />
                                                        )}
                                                        <span className="relative">{t}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </fieldset>

                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <Field id="name" label="Your name" type="text" required autoComplete="name" value={form.name} onChange={handleChange} />
                                        <Field id="email" label="Your email" type="email" required autoComplete="email" value={form.email} onChange={handleChange} />
                                    </div>

                                    <div>
                                        <Field
                                            id="message"
                                            as="textarea"
                                            label="Tell me about your project"
                                            rows={6}
                                            required
                                            maxLength={MESSAGE_MAX}
                                            value={form.message}
                                            onChange={handleChange}
                                        />
                                        <p className="mt-1.5 text-right text-xs text-slate-400">
                                            {form.message.length}/{MESSAGE_MAX}
                                        </p>
                                    </div>

                                    <motion.button
                                        whileHover={{ y: -2 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        disabled={status === "sending"}
                                        className="group relative w-full overflow-hidden rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 disabled:opacity-80"
                                    >
                                        {/* gradient sweeps in on hover */}
                                        <span
                                            aria-hidden="true"
                                            className="absolute inset-0 bg-linear-to-r from-indigo-600 to-violet-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"
                                        />
                                        <span className="relative inline-flex items-center gap-2">
                                            {status === "sending" ? (
                                                <>
                                                    <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                                                    Opening your email app…
                                                </>
                                            ) : (
                                                <>
                                                    Send message
                                                    <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                                                </>
                                            )}
                                        </span>
                                    </motion.button>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
