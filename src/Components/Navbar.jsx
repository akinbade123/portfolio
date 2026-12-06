import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolio";
import { navLinks } from "../data/navigation";
import SocialLinks from "./SocialLinks";

const links = navLinks;
// "Musa Adelowo" -> "MA"
const monogram = profile.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
const ease = [0.22, 1, 0.36, 1];
// The menu circle grows out from where the hamburger button sits (top-right)
const origin = "calc(100% - 2rem) 2rem";

// Hamburger lines: top and bottom rotate into an X, middle slides away
const lines = [
    { top: 0, width: "100%", variants: { closed: { rotate: 0, y: 0 }, open: { rotate: 45, y: 7 } } },
    { top: 7, width: "70%", variants: { closed: { opacity: 1, x: 0 }, open: { opacity: 0, x: 12 } } },
    { top: 14, width: "100%", variants: { closed: { rotate: 0, y: 0 }, open: { rotate: -45, y: -7 } } },
];

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [active, setActive] = useState("home");
    const [scrolled, setScrolled] = useState(false);
    const [hasOpened, setHasOpened] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [hovered, setHovered] = useState(null);

    // Slide the bar away while scrolling down, bring it back on any scroll up
    const { scrollY } = useScroll();
    useMotionValueEvent(scrollY, "change", (y) => {
        const prev = scrollY.getPrevious() ?? 0;
        setHidden(y > prev && y > 200);
    });

    // Highlight the link of the section currently in view
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(entry.target.id);
                });
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );
        links.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        // Navbar shadow after scrolling, and mark the last link at the very bottom of the page
        const onScroll = () => {
            setScrolled(window.scrollY > 10);
            const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
            if (atBottom) setActive(links[links.length - 1].id);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });

        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    // Lock page scroll while the mobile menu is open; close it on Escape or when resizing to desktop
    useEffect(() => {
        if (!menuOpen) return;
        document.body.style.overflow = "hidden";

        const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
        const desktop = window.matchMedia("(min-width: 768px)");
        const onResize = (e) => e.matches && setMenuOpen(false);

        window.addEventListener("keydown", onKey);
        desktop.addEventListener("change", onResize);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
            desktop.removeEventListener("change", onResize);
        };
    }, [menuOpen]);

    const toggleMenu = () => {
        setMenuOpen((open) => !open);
        setHasOpened(true);
    };

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: hidden && !menuOpen ? -100 : 0 }}
                transition={{ duration: 0.45, ease }}
                className="fixed top-0 inset-x-0 z-50 flex justify-center px-3 pointer-events-none"
            >
            {/* Full-width at the top of the page; a floating glass pill once you scroll */}
            <nav
                aria-label="Main"
                className={`pointer-events-auto w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                        ? "max-w-6xl mt-0 bg-transparent border-transparent"
                        : scrolled
                        ? "max-w-4xl mt-3 rounded-full border border-white/60 bg-white/75 backdrop-blur-xl shadow-lg shadow-indigo-500/10"
                        : "max-w-6xl mt-0 border border-transparent bg-transparent"
                }`}
            >
                <div
                    className={`flex justify-between items-center transition-all duration-500 ${
                        scrolled && !menuOpen ? "h-14 pl-2 pr-2 sm:pr-2" : "h-16 px-4 md:px-6"
                    }`}
                >
                    <motion.a
                        href="#home"
                        onClick={() => setMenuOpen(false)}
                        whileHover="hover"
                        className={`group flex items-center gap-2.5 font-bold text-lg tracking-tight transition-colors duration-300 ${
                            menuOpen ? "text-white" : "text-slate-800"
                        }`}
                    >
                        <motion.span
                            variants={{ hover: { rotate: -8, scale: 1.08 } }}
                            transition={{ type: "spring", stiffness: 400, damping: 15 }}
                            className="w-9 h-9 rounded-xl bg-linear-to-br from-indigo-600 to-violet-600 grid place-items-center text-xs font-extrabold text-white shadow-md shadow-indigo-500/30"
                        >
                            {monogram}
                        </motion.span>
                        <span>
                            {profile.shortName}
                            <span className={menuOpen ? "text-indigo-400" : "text-indigo-600"}>.</span>
                        </span>
                    </motion.a>

                    {/* Desktop links: hover highlight follows the mouse, active link gets a solid pill */}
                    <ul className="hidden md:flex items-center gap-0.5 text-sm font-medium" onMouseLeave={() => setHovered(null)}>
                        {links.map((l) => {
                            const isActive = active === l.id;
                            return (
                                <li key={l.id}>
                                    <a
                                        href={`#${l.id}`}
                                        aria-current={isActive ? "page" : undefined}
                                        onMouseEnter={() => setHovered(l.id)}
                                        onFocus={() => setHovered(l.id)}
                                        className={`relative block rounded-full px-3 lg:px-3.5 py-2 transition-colors duration-300 ${
                                            isActive ? "text-white" : "text-slate-600 hover:text-slate-900"
                                        }`}
                                    >
                                        {hovered === l.id && !isActive && (
                                            <motion.span
                                                layoutId="nav-hover"
                                                className="absolute inset-0 rounded-full bg-indigo-50"
                                                transition={{ type: "spring", stiffness: 400, damping: 32 }}
                                            />
                                        )}
                                        {isActive && (
                                            <motion.span
                                                layoutId="nav-active"
                                                className="absolute inset-0 rounded-full bg-linear-to-r from-indigo-600 to-violet-600 shadow-md shadow-indigo-500/30"
                                                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                            />
                                        )}
                                        <span className="relative">{l.label}</span>
                                    </a>
                                </li>
                            );
                        })}
                    </ul>

                    {/* CTA (large screens) */}
                    <motion.a
                        href="#contact"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.96 }}
                        className="group relative hidden lg:inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white"
                    >
                        <span
                            aria-hidden="true"
                            className="absolute inset-0 bg-linear-to-r from-indigo-600 to-violet-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"
                        />
                        <span className="relative">Let's talk</span>
                        <ArrowUpRight className="relative w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </motion.a>

                    {/* Hamburger: three lines that morph into an X */}
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        className={`md:hidden relative w-11 h-11 -mr-2 grid place-items-center rounded-full transition-colors duration-300 ${
                            menuOpen ? "bg-white/10 text-white" : "text-slate-800 hover:bg-slate-100"
                        }`}
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        onClick={toggleMenu}
                    >
                        <motion.span
                            className="relative block w-6 h-4"
                            initial={false}
                            animate={menuOpen ? "open" : "closed"}
                        >
                            {lines.map((line, i) => (
                                <motion.span
                                    key={i}
                                    className="absolute left-0 h-0.5 rounded-full bg-current"
                                    style={{ top: line.top, width: line.width, originX: 0.5, originY: 0.5 }}
                                    variants={line.variants}
                                    transition={{ duration: 0.35, ease }}
                                />
                            ))}
                        </motion.span>

                        {/* Pulsing dot to invite the first tap */}
                        {!hasOpened && (
                            <span className="absolute top-2 right-2 flex w-2.5 h-2.5" aria-hidden="true">
                                <span className="absolute inline-flex w-full h-full rounded-full bg-indigo-500 opacity-75 animate-ping" />
                                <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-indigo-600" />
                            </span>
                        )}
                    </motion.button>
                </div>
            </nav>
            </motion.header>

            {/* Full-screen mobile menu. Lives outside <nav> because backdrop-blur
                would otherwise trap this fixed overlay inside the 64px navbar. */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        id="mobile-menu"
                        className="md:hidden fixed inset-0 z-40 bg-slate-950 text-white overflow-y-auto"
                        initial={{ clipPath: `circle(0px at ${origin})` }}
                        animate={{ clipPath: `circle(150% at ${origin})` }}
                        exit={{ clipPath: `circle(0px at ${origin})`, transition: { duration: 0.5, ease, delay: 0.15 } }}
                        transition={{ duration: 0.7, ease }}
                    >
                        {/* drifting glows */}
                        <motion.div
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 rounded-full bg-indigo-600/30 blur-3xl"
                            animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <motion.div
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-0 -left-24 w-72 h-72 rounded-full bg-violet-600/20 blur-3xl"
                            animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
                            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                        />

                        <div className="relative min-h-full flex flex-col px-6 pt-24 pb-10">
                            <motion.ul
                                className="flex-1 space-y-1"
                                initial="hidden"
                                animate="show"
                                exit="exit"
                                variants={{
                                    show: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } },
                                    exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
                                }}
                            >
                                {links.map((l) => {
                                    const isActive = active === l.id;
                                    return (
                                        <li key={l.id} className="overflow-hidden">
                                            <motion.a
                                                href={`#${l.id}`}
                                                onClick={() => setMenuOpen(false)}
                                                aria-current={isActive ? "page" : undefined}
                                                variants={{
                                                    hidden: { y: "100%", opacity: 0 },
                                                    show: { y: 0, opacity: 1, transition: { duration: 0.6, ease } },
                                                    exit: { y: "100%", opacity: 0, transition: { duration: 0.25 } },
                                                }}
                                                whileTap={{ x: 8 }}
                                                className="group flex items-baseline gap-4 py-2"
                                            >
                                                <span
                                                    className={`text-4xl sm:text-5xl font-bold tracking-tight transition-colors ${
                                                        isActive
                                                            ? "bg-linear-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent"
                                                            : "text-white/90 group-hover:text-indigo-300"
                                                    }`}
                                                >
                                                    {l.label}
                                                </span>
                                                {isActive && (
                                                    <motion.span
                                                        className="w-2 h-2 rounded-full bg-indigo-400 self-center"
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                        transition={{ delay: 0.7, type: "spring", stiffness: 400, damping: 15 }}
                                                    />
                                                )}
                                            </motion.a>
                                        </li>
                                    );
                                })}
                            </motion.ul>

                            {/* Contact footer of the menu */}
                            <motion.div
                                className="mt-10 pt-6 border-t border-white/10 space-y-4"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0, transition: { delay: 0.7, duration: 0.5, ease } }}
                                exit={{ opacity: 0, transition: { duration: 0.15 } }}
                            >
                                <p className="inline-flex items-center gap-2 text-sm text-emerald-400">
                                    <span className="relative flex w-2 h-2">
                                        <span className="absolute inline-flex w-full h-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                                        <span className="relative inline-flex w-2 h-2 rounded-full bg-emerald-500" />
                                    </span>
                                    Open to new opportunities
                                </p>
                                <a
                                    href={`mailto:${profile.email}`}
                                    className="block text-lg font-medium text-white/90 break-all hover:text-indigo-300 transition-colors"
                                >
                                    {profile.email}
                                </a>
                                <SocialLinks
                                    className="flex gap-3"
                                    linkClassName="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white/80 hover:bg-indigo-600 hover:border-indigo-600 transition-colors"
                                    iconClassName="w-4 h-4"
                                />
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
