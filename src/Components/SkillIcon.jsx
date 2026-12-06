import { useState } from "react";
import { TerminalIcon } from "lucide-react";

// Turns a skill name into a Simple Icons slug, e.g.
// "Next.js" -> "nextdotjs", "Tailwind CSS" -> "tailwindcss", "C++" -> "cplusplus"
const toSlug = (name) =>
    name
        .toLowerCase()
        .trim()
        .replace(/\+/g, "plus")
        .replace(/\./g, "dot")
        .replace(/#/g, "sharp")
        .replace(/&/g, "and")
        .normalize("NFD")
        .replace(/[^a-z0-9]/g, "");

// Shows the brand logo for a skill (from cdn.simpleicons.org).
// Set `icon` on a skill in portfolio.js to override the guessed slug.
// Falls back to a generic icon if no logo exists (or nothing, with showFallback={false}).
const SkillIcon = ({ name, icon, className = "w-6 h-6", showFallback = true }) => {
    const slug = icon || toSlug(name);
    const [failedSlug, setFailedSlug] = useState(null);

    if (!slug || failedSlug === slug) {
        if (!showFallback) return null;
        return <TerminalIcon className={`${className} text-indigo-600`} aria-hidden="true" />;
    }

    return (
        <img
            src={`https://cdn.simpleicons.org/${slug}`}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className={`${className} object-contain`}
            onError={() => setFailedSlug(slug)}
        />
    );
};

export default SkillIcon;
