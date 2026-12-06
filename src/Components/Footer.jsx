import { ArrowUp } from "lucide-react";
import { profile } from "../data/portfolio";
import SocialLinks from "./SocialLinks";

// Simple footer — the contact form lives in the Contact section above.
const Footer = () => {
    return (
        <footer className="border-t border-slate-200 bg-white">
            <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
                <div>
                    <a href="#home" className="font-bold text-lg tracking-tight text-slate-800">
                        {profile.shortName}
                        <span className="text-indigo-600">.</span>
                    </a>
                    <p className="mt-1 text-sm text-slate-500">
                        © {new Date().getFullYear()} {profile.name}. All rights reserved.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <SocialLinks
                        className="flex gap-2"
                        linkClassName="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:text-white hover:bg-indigo-600 hover:border-indigo-600 transition-colors"
                        iconClassName="w-4 h-4"
                    />
                    <a
                        href="#home"
                        aria-label="Back to top"
                        title="Back to top"
                        className="p-2.5 rounded-xl bg-slate-900 text-white hover:bg-indigo-600 transition-colors"
                    >
                        <ArrowUp className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
