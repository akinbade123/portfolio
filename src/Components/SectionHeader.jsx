import { motion } from "motion/react";
import { ease } from "./motionPresets";

// Shared heading so every section looks (and animates) consistently.
const SectionHeader = ({ title, subtitle, dark = false }) => (
    <motion.div
        className="text-center mb-10 md:mb-14"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.6 }}
    >
        <motion.h2
            className={`text-3xl md:text-4xl font-bold ${dark ? "text-white" : "text-slate-800"}`}
            variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}
        >
            {title}
        </motion.h2>
        {/* little underline that draws itself */}
        <motion.span
            aria-hidden="true"
            className="block h-1 w-12 mx-auto mt-3 rounded-full bg-linear-to-r from-indigo-500 to-yellow-400 origin-center"
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.6, ease, delay: 0.2 } } }}
        />
        {subtitle && (
            <motion.p
                className={`mt-3 ${dark ? "text-slate-400" : "text-slate-500"}`}
                variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.6, delay: 0.3 } } }}
            >
                {subtitle}
            </motion.p>
        )}
    </motion.div>
);

export default SectionHeader;
