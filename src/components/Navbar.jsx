import { useEffect, useState } from "react";
import {
    AnimatePresence,
    MotionConfig,
    motion,
    useMotionValueEvent,
    useScroll,
    useSpring,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
const LINKS = [
    ["Home", "#home"],
    ["Services", "#services"],
    ["Products", "#products"],
    ["Clients", "#clients"],
    ["Contact", "#contact"],
];

// Entrance animation: children appear one after another
const list = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } },
};

const item = {
    hidden: { opacity: 0, y: -16 },
    show: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 300, damping: 20 },
    },
};

const word = {
    hidden: {},
    show: { transition: { staggerChildren: 0.045, delayChildren: 0.2 } },
};

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [active, setActive] = useState("#home");
    const [hovered, setHovered] = useState(null);
    const [open, setOpen] = useState(false);

    const { scrollY, scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

    // Updates the compact style and the highlighted link
    const syncWithScroll = (y) => {
        setScrolled(y > 40);

        let current = "#home";
        for (const [, href] of LINKS) {
            const section = document.querySelector(href);
            if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.35) {
                current = href;
            }
        }

        // A short last section may never reach the line above
        const atBottom =
            y > 0 && window.innerHeight + y >= document.documentElement.scrollHeight - 2;
        setActive(atBottom ? LINKS[LINKS.length - 1][1] : current);
    };

    // Covers a refresh in the middle of the page
    useEffect(() => {
        syncWithScroll(window.scrollY);
    }, []);

    useMotionValueEvent(scrollY, "change", (y) => {
        const previous = scrollY.getPrevious() ?? 0;

        // Hide when scrolling down, show when scrolling up
        if (y < 150) setHidden(false);
        else if (Math.abs(y - previous) > 4) setHidden(y > previous);

        syncWithScroll(y);
    });

    // Escape closes the mobile menu
    useEffect(() => {
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    return (
        <MotionConfig reducedMotion="user">
            {/* <nav className="relative z-20 flex items-center justify-between border-b border-white/10 bg-[#0B0B0D]/80 px-6 py-5 backdrop-blur-md md:px-12 lg:px-20">
                      <a href="#home" className="flex flex-col">
                        <span className="text-2xl font-extrabold tracking-tight text-[#EB5C29]">
                          Stackenzo
                        </span>
                        <span className="text-[9px] tracking-[4px] text-zinc-400">
                          IT DEPARTMENT
                        </span>
                      </a>
            
                      <div className="hidden items-center gap-8 md:flex">
                        {[
                          ["Home", "#home"],
                          ["Services", "#services"],
                          ["Products", "#products"],
                          ["Clients", "#clients"],
                          ["Contact", "#contact"],
                        ].map(([label, href]) => (
                          <a
                            key={label}
                            href={href}
                            className="text-sm text-zinc-300 transition-colors duration-300 hover:text-[#EB5C29]"
                          >
                            {label}
                          </a>
                        ))}
                      </div>
            
                      <a
                        href="#contact"
                        className="rounded-md border border-[#EB5C29]/50 px-4 py-2 text-sm transition-all duration-300 hover:bg-[#EB5C29] hover:text-white"
                      >
                        Let's talk ↗
                      </a>
                    </nav> */}

            {/* Scroll progress line */}
            <motion.div
                style={{ scaleX: progress }}
                className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#EB5C29] to-amber-400"
            />

            <motion.header
                layoutRoot
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: hidden && !open ? "-130%" : 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
                onFocusCapture={() => setHidden(false)}
                className="fixed inset-x-0 top-0 z-50 text-white"
            >
                <nav
                    className={`mx-auto flex items-center justify-between border backdrop-blur-md transition-all duration-500 ${scrolled
                        ? "mt-3 max-w-[min(64rem,calc(100%-1.5rem))] rounded-2xl border-[#EB5C29]/25 bg-[#0B0B0D]/85 px-5 py-3 shadow-xl shadow-[#EB5C29]/10"
                        : "mt-0 max-w-full rounded-none border-transparent border-b-white/10 bg-[#0B0B0D]/80 px-6 py-5 md:px-12 lg:px-20"
                        }`}
                >
                    {/* Logo: letters drop in one by one */}
                    <motion.a
                        href="#home"
                        aria-label="Stackenzo IT Department"
                        initial="hidden"
                        animate="show"
                        whileHover={{ scale: 1.04 }}
                        className="flex flex-col"
                    >
                        <motion.span
                            variants={word}
                            className="text-2xl font-extrabold tracking-tight text-[#EB5C29]"
                        >
                            {"Stackenzo".split("").map((letter, i) => (
                                <motion.span key={i} variants={item} className="inline-block">
                                    {letter}
                                </motion.span>
                            ))}
                        </motion.span>
                        <motion.span
                            initial={{ opacity: 0, letterSpacing: "10px" }}
                            animate={{ opacity: 1, letterSpacing: "4px" }}
                            transition={{ delay: 0.7, duration: 0.6 }}
                            className="whitespace-nowrap text-[9px] text-zinc-400"
                        >
                            IT DEPARTMENT
                        </motion.span>
                    </motion.a>

                    {/* Desktop links */}
                    <motion.div
                        variants={list}
                        initial="hidden"
                        animate="show"
                        onMouseLeave={() => setHovered(null)}
                        className="hidden items-center gap-1 md:flex"
                    >
                        {LINKS.map(([label, href]) => (
                            <motion.a
                                key={label}
                                href={href}
                                variants={item}
                                onMouseEnter={() => setHovered(href)}
                                aria-current={active === href ? "location" : undefined}
                                className={`relative px-3 py-2 text-sm transition-colors duration-300 hover:text-white ${active === href ? "text-[#EB5C29]" : "text-zinc-300"
                                    }`}
                            >
                                {hovered === href && (
                                    <motion.span
                                        layoutId="nav-hover"
                                        className="absolute inset-0 rounded-full bg-white/10"
                                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                                    />
                                )}
                                <span className="relative">{label}</span>
                                {active === href && (
                                    <motion.span
                                        layoutId="nav-active"
                                        className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-[#EB5C29]"
                                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    />
                                )}
                            </motion.a>
                        ))}
                    </motion.div>

                    <motion.a
                        href="#contact"
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8, type: "spring", stiffness: 260, damping: 18 }}
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative inline-flex items-center gap-2 overflow-hidden whitespace-nowrap rounded-full border border-[#EB5C29]/50 px-5 py-3 text-sm transition-all duration-300 hover:bg-[#EB5C29] hover:border-[#EB5C29]

                        before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/40 before:to-transparent before:transition-transform before:duration-700 hover:before:translate-x-full"
                    >
                        <span className="relative z-10 text-[0.8rem]">Let's talk</span>

                        <ArrowUpRight
                            size={17}
                            strokeWidth={2}
                            className="relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </motion.a>
                </nav>

                {/* Mobile menu */}
                <AnimatePresence>
                    {open && (
                        <motion.div
                            initial={{ opacity: 0, y: -12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            className="mx-3 mt-2 flex flex-col rounded-2xl border border-white/10 bg-[#0B0B0D]/95 p-3 md:hidden"
                        >
                            {LINKS.map(([label, href], i) => (
                                <motion.a
                                    key={label}
                                    href={href}
                                    onClick={() => setOpen(false)}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className={`rounded-lg px-4 py-3 text-sm ${active === href ? "bg-[#EB5C29]/10 text-[#EB5C29]" : "text-zinc-300"
                                        }`}
                                >
                                    {label}
                                </motion.a>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.header>
        </MotionConfig>
    );
}