
import { useEffect, useState } from "react";
import {
    AnimatePresence,
    MotionConfig,
    motion,
    useMotionValueEvent,
    useScroll,
    useSpring,
} from "motion/react";

import {
    ArrowUpRight,
    Menu,
    X,
} from "lucide-react";

const LINKS = [
    ["Home", "#home"],
    ["Services", "#services"],
    ["Products", "#products"],
    ["Clients", "#clients"],
    ["Contact", "#contact"],
];

const list = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.35,
        },
    },
};

const item = {
    hidden: {
        opacity: 0,
        y: -16,
    },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            type: "spring",
            stiffness: 300,
            damping: 20,
        },
    },
};

const word = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.045,
            delayChildren: 0.2,
        },
    },
};

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [active, setActive] = useState("#home");
    const [hovered, setHovered] = useState(null);
    const [open, setOpen] = useState(false);

    const { scrollY, scrollYProgress } = useScroll();

    const progress = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 30,
    });

    // Active section detection
    const syncWithScroll = (y) => {
        setScrolled(y > 40);

        let current = "#home";

        for (const [, href] of LINKS) {
            const section = document.querySelector(href);

            if (
                section &&
                section.getBoundingClientRect().top <=
                    window.innerHeight * 0.35
            ) {
                current = href;
            }
        }

        const atBottom =
            y > 0 &&
            window.innerHeight + y >=
                document.documentElement.scrollHeight - 2;

        setActive(
            atBottom
                ? LINKS[LINKS.length - 1][1]
                : current
        );
    };

    // Initial scroll detection
    useEffect(() => {
        syncWithScroll(window.scrollY);
    }, []);

    // Scroll listener
    useMotionValueEvent(scrollY, "change", (y) => {
        const previous = scrollY.getPrevious() ?? 0;

        if (y < 150) {
            setHidden(false);
        } else if (Math.abs(y - previous) > 4) {
            setHidden(y > previous);
        }

        syncWithScroll(y);
    });

    // Close menu with Escape
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === "Escape") {
                setOpen(false);
            }
        };

        window.addEventListener("keydown", onKey);

        return () => {
            window.removeEventListener("keydown", onKey);
        };
    }, []);

    // Prevent background scrolling
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [open]);

    // Smooth navigation
    const handleNavigation = (e, href) => {
        e.preventDefault();

        const section = document.querySelector(href);

        if (section) {
            const headerOffset = 90;

            const top =
                section.getBoundingClientRect().top +
                window.scrollY -
                headerOffset;

            window.scrollTo({
                top,
                behavior: "smooth",
            });

            setActive(href);
        }

        setHovered(null);
        setOpen(false);
    };

    return (
        <MotionConfig reducedMotion="user">

            {/* Scroll Progress */}
            <motion.div
                style={{ scaleX: progress }}
                className="
                    fixed inset-x-0 top-0 z-[60]
                    h-[3px] origin-left
                    bg-[#EB5C29]
                "
            />

            {/* Navbar */}
            <motion.header
                initial={{ y: -100, opacity: 0 }}
                animate={{
                    y: hidden && !open ? "-130%" : 0,
                    opacity: 1,
                }}
                transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 26,
                }}
                onFocusCapture={() => setHidden(false)}
                className="
                    fixed inset-x-0 top-0 z-50
                    text-white
                "
            >
                <nav
                    className={`
                        mx-auto flex items-center justify-between
                        border backdrop-blur-xl
                        transition-all duration-500

                        ${
                            scrolled
                                ? `
                                    mt-3
                                    w-[calc(100%-1rem)]
                                    min-[390px]:w-[calc(100%-1.5rem)]
                                    max-w-[64rem]
                                    rounded-2xl
                                    border-[#EB5C29]/25
                                    bg-[#0B0B0D]/90
                                    px-3 py-3
                                    min-[390px]:px-4
                                    min-[580px]:px-5
                                    shadow-xl
                                    shadow-[#EB5C29]/10
                                `
                                : `
                                    mt-0 w-full
                                    rounded-none
                                    border-[#EB5C29]/25
                                    border-b-white/10
                                    bg-black
                                    px-3 py-4
                                    min-[360px]:px-4
                                    min-[480px]:px-5
                                    min-[580px]:px-6
                                    min-[768px]:px-8
                                    min-[992px]:px-10
                                    min-[1050px]:px-12
                                    min-[1130px]:px-14
                                    min-[1200px]:px-16
                                    min-[1280px]:px-20
                                    min-[1400px]:px-24
                                `
                        }
                    `}
                >

                    {/* Logo */}
                    <motion.a
                        href="#home"
                        aria-label="Stackenzo IT Department"
                        onClick={(e) =>
                            handleNavigation(e, "#home")
                        }
                        initial="hidden"
                        animate="show"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.94 }}
                        className="
                            relative z-10
                            flex shrink-0 flex-col
                            origin-left
                        "
                    >
                        <motion.span
                            variants={word}
                            className="
                                text-xl font-extrabold
                                tracking-tight text-[#EB5C29]
                                min-[360px]:text-[21px]
                                min-[390px]:text-[22px]
                                min-[480px]:text-2xl
                            "
                        >
                            {"Stackenzo".split("").map(
                                (letter, i) => (
                                    <motion.span
                                        key={i}
                                        variants={item}
                                        className="inline-block"
                                    >
                                        {letter}
                                    </motion.span>
                                )
                            )}
                        </motion.span>

                        <motion.span
                            initial={{
                                opacity: 0,
                                letterSpacing: "10px",
                            }}
                            animate={{
                                opacity: 1,
                                letterSpacing: "4px",
                            }}
                            transition={{
                                delay: 0.7,
                                duration: 0.6,
                            }}
                            className="
                                whitespace-nowrap
                                text-[7px] text-zinc-400
                                min-[360px]:text-[8px]
                                min-[480px]:text-[9px]
                            "
                        >
                            IT DEPARTMENT
                        </motion.span>
                    </motion.a>

                    {/* Desktop Navigation */}
                    <motion.div
                        variants={list}
                        initial="hidden"
                        animate="show"
                        onMouseLeave={() => setHovered(null)}
                        className="
                            hidden items-center
                            gap-0.5
                            min-[1050px]:gap-1
                            min-[1130px]:gap-1.5
                            min-[1200px]:gap-2
                            min-[1280px]:gap-2.5
                            min-[1400px]:gap-3
                            min-[992px]:flex
                        "
                    >
                        {LINKS.map(([label, href]) => (
                            <motion.a
                                key={label}
                                href={href}
                                variants={item}
                                onClick={(e) =>
                                    handleNavigation(e, href)
                                }
                                onMouseEnter={() =>
                                    setHovered(href)
                                }
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.9 }}
                                aria-current={
                                    active === href
                                        ? "location"
                                        : undefined
                                }
                                className={`
                                    relative rounded-full
                                    px-2 py-2
                                    min-[1050px]:px-2.5
                                    min-[1130px]:px-3
                                    min-[1280px]:px-3.5
                                    min-[1400px]:px-4
                                    text-sm
                                    whitespace-nowrap
                                    transition-colors duration-300

                                    ${
                                        active === href
                                            ? "text-[#EB5C29]"
                                            : "text-zinc-300 hover:text-white"
                                    }
                                `}
                            >

                                {/* Hover Background */}
                                {hovered === href && (
                                    <motion.span
                                        layoutId="nav-hover"
                                        className="
                                            absolute inset-0
                                            rounded-full
                                            bg-white/10
                                        "
                                        transition={{
                                            type: "spring",
                                            stiffness: 400,
                                            damping: 30,
                                        }}
                                    />
                                )}

                                <span className="relative z-10">
                                    {label}
                                </span>

                                {/* Active Indicator */}
                                {active === href && (
                                    <motion.span
                                        layoutId="nav-active"
                                        className="
                                            absolute inset-x-3
                                            bottom-0 h-0.5
                                            rounded-full
                                            bg-[#EB5C29]
                                        "
                                        transition={{
                                            type: "spring",
                                            stiffness: 380,
                                            damping: 30,
                                        }}
                                    />
                                )}

                            </motion.a>
                        ))}
                    </motion.div>

                    {/* Desktop CTA */}
                    <motion.a
                        href="#contact"
                        onClick={(e) =>
                            handleNavigation(e, "#contact")
                        }
                        initial={{
                            opacity: 0,
                            scale: 0.6,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                        }}
                        transition={{
                            delay: 0.8,
                            type: "spring",
                            stiffness: 260,
                            damping: 18,
                        }}
                        whileHover={{
                            scale: 1.05,
                            y: -2,
                        }}
                        whileTap={{ scale: 0.94 }}
                        className="
                            group relative hidden
                            items-center gap-2
                            overflow-hidden whitespace-nowrap
                            rounded-full
                            border border-[#EB5C29]/50
                            px-4 py-4
                            min-[1050px]:px-4
                            min-[1200px]:px-5
                            min-[1400px]:px-6
                            text-sm
                            transition-all duration-300
                            hover:border-[#EB5C29]
                            hover:bg-[#EB5C29]
                            min-[992px]:inline-flex
                        "
                    >
                        <span
                            className="
                                absolute inset-0
                                -translate-x-full
                                bg-gradient-to-r
                                from-transparent via-white/40
                                to-transparent
                                transition-transform duration-700
                                group-hover:translate-x-full
                            "
                        />

                        <span className="relative z-10 text-[0.8rem]">
                            Let's talk
                        </span>

                        <ArrowUpRight
                            size={17}
                            strokeWidth={2}
                            className="
                                relative z-10
                                transition-transform duration-300
                                group-hover:translate-x-1
                                group-hover:-translate-y-1
                            "
                        />
                    </motion.a>

                    {/* Mobile Menu Button */}
                    <motion.button
                        type="button"
                        onClick={() => setOpen(!open)}
                        whileTap={{
                            scale: 0.85,
                            rotate: 8,
                        }}
                        aria-label={
                            open ? "Close menu" : "Open menu"
                        }
                        aria-expanded={open}
                        className="
                            relative z-20
                            flex shrink-0
                            items-center justify-center
                            rounded-full
                            border border-white/15
                            bg-white/5
                            p-2
                            min-[390px]:p-2.5
                            text-white
                            transition-colors duration-300
                            hover:border-[#EB5C29]/60
                            hover:bg-[#EB5C29]/10
                            min-[992px]:hidden
                        "
                    >
                        <AnimatePresence
                            mode="wait"
                            initial={false}
                        >
                            {open ? (
                                <motion.span
                                    key="close"
                                    initial={{
                                        opacity: 0,
                                        rotate: -90,
                                        scale: 0.5,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        rotate: 0,
                                        scale: 1,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        rotate: 90,
                                        scale: 0.5,
                                    }}
                                >
                                    <X size={22} />
                                </motion.span>
                            ) : (
                                <motion.span
                                    key="menu"
                                    initial={{
                                        opacity: 0,
                                        rotate: 90,
                                        scale: 0.5,
                                    }}
                                    animate={{
                                        opacity: 1,
                                        rotate: 0,
                                        scale: 1,
                                    }}
                                    exit={{
                                        opacity: 0,
                                        rotate: -90,
                                        scale: 0.5,
                                    }}
                                >
                                    <Menu size={22} />
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </motion.button>

                </nav>

                {/* Mobile Navigation */}
                <AnimatePresence>
                    {open && (
                        <>
                            {/* Backdrop */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setOpen(false)}
                                className="
                                    fixed inset-0 -z-10
                                    bg-black/60
                                    backdrop-blur-sm
                                    min-[992px]:hidden
                                "
                            />

                            {/* Mobile Menu */}
                            <motion.div
                                initial={{
                                    opacity: 0,
                                    y: -15,
                                    scale: 0.96,
                                }}
                                animate={{
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                }}
                                exit={{
                                    opacity: 0,
                                    y: -15,
                                    scale: 0.96,
                                }}
                                transition={{
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 25,
                                }}
                                className="
                                    mx-3 mt-2
                                    flex flex-col
                                    overflow-hidden
                                    rounded-2xl
                                    border border-[#EB5C29]/20
                                    bg-[#0B0B0D]/[0.98]
                                    p-3
                                    shadow-2xl shadow-black/40
                                    min-[360px]:mx-4
                                    min-[480px]:mx-6
                                    min-[768px]:mx-8
                                    min-[992px]:hidden
                                "
                            >
                                {LINKS.map(
                                    ([label, href], i) => (
                                        <motion.a
                                            key={label}
                                            href={href}
                                            onClick={(e) =>
                                                handleNavigation(
                                                    e,
                                                    href
                                                )
                                            }
                                            initial={{
                                                opacity: 0,
                                                x: -20,
                                            }}
                                            animate={{
                                                opacity: 1,
                                                x: 0,
                                            }}
                                            transition={{
                                                delay: i * 0.06,
                                            }}
                                            whileHover={{ x: 5 }}
                                            whileTap={{
                                                scale: 0.96,
                                            }}
                                            className={`
                                                relative flex
                                                items-center
                                                justify-between
                                                rounded-xl
                                                px-3 py-3
                                                min-[390px]:px-4
                                                min-[390px]:py-3.5
                                                text-sm
                                                transition-colors duration-300

                                                ${
                                                    active === href
                                                        ? "bg-[#EB5C29]/10 font-semibold text-[#EB5C29]"
                                                        : "text-zinc-300 hover:bg-white/5 hover:text-white"
                                                }
                                            `}
                                        >
                                            <span>{label}</span>

                                            {active === href && (
                                                <motion.span
                                                    layoutId="mobile-active"
                                                    className="
                                                        h-1.5 w-1.5
                                                        rounded-full
                                                        bg-[#EB5C29]
                                                    "
                                                />
                                            )}
                                        </motion.a>
                                    )
                                )}

                                {/* Mobile CTA */}
                                <motion.a
                                    href="#contact"
                                    onClick={(e) =>
                                        handleNavigation(
                                            e,
                                            "#contact"
                                        )
                                    }
                                    whileTap={{ scale: 0.96 }}
                                    className="
                                        mt-3 flex
                                        items-center
                                        justify-center gap-2
                                        rounded-xl
                                        bg-[#EB5C29]
                                        px-5 py-3.5
                                        text-sm font-semibold
                                        text-white
                                        transition-colors duration-300
                                        hover:bg-[#d94c1d]
                                    "
                                >
                                    Let's talk
                                    <ArrowUpRight size={17} />
                                </motion.a>

                            </motion.div>
                        </>
                    )}
                </AnimatePresence>

            </motion.header>

        </MotionConfig>
    );
}
