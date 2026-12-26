import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logo1 from "../assets/navbar/logos1.png";
import logo2 from "../assets/navbar/logos2.png";

const links = [
    ["Home", "#home"],
    ["Services", "#services"],
    ["Products", "#products"],
    ["Clients", "#clients"],
    ["Contact", "#contact"],
];

const menuLinks = links.slice(0, -1);

const dropIn = (delay) => ({
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    transition: {
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
    },
});

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState("#home");
    const [open, setOpen] = useState(false);
    const [slider, setSlider] = useState({ left: 0, width: 0 });

    const listRef = useRef(null);
    const itemRefs = useRef({});
    const targetRef = useRef(null); // section we are scrolling to after a click
    const timerRef = useRef(null);

    // Runs 200ms after scrolling stops
    const waitForScrollEnd = () => {
        clearTimeout(timerRef.current);

        timerRef.current = setTimeout(() => {
            const target = targetRef.current;
            const el = target && document.querySelector(target.href);
            if (!el) return;

            const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
            const missed = Math.abs(el.getBoundingClientRect().top - margin) > 5;
            const atBottom =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 2;

            // The page shifted while scrolling, so try again
            if (missed && !atBottom && target.retries > 0) {
                target.retries -= 1;
                el.scrollIntoView({ behavior: "smooth" });
                waitForScrollEnd();
            } else {
                targetRef.current = null;
            }
        }, 200);
    };

    // Navbar background and active section tracking
    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 130);

            // Keep the clicked item active while the page is scrolling to it
            if (targetRef.current) {
                waitForScrollEnd();
                return;
            }

            let current = "#home";
            let closest = -Infinity;

            links.forEach(([, href]) => {
                const el = document.querySelector(href);
                if (!el) return;

                const top = el.getBoundingClientRect().top;

                if (top <= 120 && top > closest) {
                    closest = top;
                    current = href;
                }
            });

            const atBottom =
                window.scrollY > 0 &&
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 2;

            if (atBottom && document.querySelector("#contact")) {
                current = "#contact";
            }

            setActive(current);
        };

        // If the user scrolls manually, release the click lock
        const cancel = () => {
            targetRef.current = null;
            clearTimeout(timerRef.current);
        };

        onScroll();

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("wheel", cancel, { passive: true });
        window.addEventListener("touchstart", cancel, { passive: true });

        return () => {
            cancel();
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("wheel", cancel);
            window.removeEventListener("touchstart", cancel);
        };
    }, []);

    // Position of the sliding pill
    useLayoutEffect(() => {
        const move = () => {
            const el = itemRefs.current[active];

            if (!el) {
                setSlider({ left: 0, width: 0 });
                return;
            }

            setSlider({ left: el.offsetLeft, width: el.offsetWidth });
        };

        move();

        const observer = new ResizeObserver(move);

        if (listRef.current) {
            observer.observe(listRef.current);
        }

        Object.values(itemRefs.current).forEach((el) => {
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [active]);

    // Mobile menu: lock page scroll and close on Escape
    useEffect(() => {
        if (!open) return;

        const onKey = (e) => {
            if (e.key === "Escape") setOpen(false);
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [open]);

    const go = (e, href) => {
        e.preventDefault();
        setOpen(false);
        setActive(href); // slide the pill immediately

        const el = document.querySelector(href);

        if (!el) {
            console.warn(`No element with id ${href}`);
            return;
        }

        targetRef.current = { href, retries: 2 };
        window.history.replaceState(window.history.state, "", href);

        // Wait a frame so the mobile menu can unlock body scroll
        requestAnimationFrame(() => {
            el.scrollIntoView({ behavior: "smooth" });
            waitForScrollEnd();
        });
    };

    return (
        <MotionConfig reducedMotion="user">
            <div style={{ fontFamily: "'Inter Tight', Inter, sans-serif" }}>
                {/* Navbar */}
                <motion.header
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className={`fixed inset-x-0 top-0 z-50 flex h-[84px] items-center transition-all duration-300 ${scrolled ? "bg-white shadow-md" : "bg-transparent"
                        }`}
                >
                    <nav className="mx-auto flex w-full items-center justify-between px-4 lg:w-[95%] lg:px-0">
                        {/* Logo */}
                        <motion.a
                            {...dropIn(0.2)}
                            href="#home"
                            onClick={(e) => go(e, "#home")}
                            className="flex shrink-0 items-center gap-3"
                        >
                            <span className="flex h-[80px] w-[80px] lg:h-[180px] lg:w-[160px] items-center justify-center rounded-full">
                                <img
                                    className="h-[100%] w-[100%] object-contain"
                                    src={scrolled ? logo2 : logo1}
                                    alt="Stackenzo"
                                />
                            </span>

                            {/* <span
                                className={`text-lg font-semibold tracking-tight transition-colors ${scrolled ? "text-gray-900" : "text-white"
                                    }`}
                            >
                                STACKENZO IT
                            </span> */}
                        </motion.a>

                        {/* Desktop navigation */}
                        <motion.ul
                            ref={listRef}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                                duration: 0.6,
                                delay: 0.3,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className={`relative hidden items-center rounded-full p-1 lg:flex ${scrolled ? "bg-gray-100" : "bg-white"
                                }`}
                        >
                            {/* Sliding pill */}
                            <motion.span
                                aria-hidden="true"
                                className="pointer-events-none absolute bottom-1 left-0 top-1 rounded-full bg-gradient-to-b from-[#4a90f5] to-[#2455c3]"
                                initial={false}
                                animate={{ x: slider.left, width: slider.width }}
                                transition={{
                                    type: "spring",
                                    stiffness: 380,
                                    damping: 32,
                                }}
                            />

                            {menuLinks.map(([name, href], i) => (
                                <motion.li
                                    key={href}
                                    ref={(el) => {
                                        itemRefs.current[href] = el;
                                    }}
                                    {...dropIn(0.5 + i * 0.1)}
                                    className="relative"
                                >
                                    <a
                                        href={href}
                                        onClick={(e) => go(e, href)}
                                        className={`relative z-10 block rounded-full px-7 py-2.5 text-[0.95rem] font-medium transition-colors duration-300 ${active === href
                                            ? "text-white"
                                            : "text-gray-700 hover:text-[#2f6fe4]"
                                            }`}
                                    >
                                        {name}
                                    </a>
                                </motion.li>
                            ))}
                        </motion.ul>

                        {/* Contact button */}
                        <motion.div {...dropIn(0.8)} className="hidden lg:block">
                            <a
                                href="#contact"
                                onClick={(e) => go(e, "#contact")}
                                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#3a4150] to-[#0b0d12] px-6 py-3 text-[0.95rem] font-medium text-white transition hover:shadow-lg"
                            >
                                Contact
                                <ArrowUpRight
                                    size={17}
                                    className="transition-transform duration-300 group-hover:rotate-45"
                                />
                            </a>
                        </motion.div>

                        {/* Mobile menu button */}
                        <button
                            type="button"
                            aria-label="Open menu"
                            aria-expanded={open}
                            onClick={() => setOpen(true)}
                            className={`flex h-11 w-11 items-center justify-center rounded-full text-gray-900 lg:hidden ${scrolled ? "bg-gray-100" : "bg-white"
                                }`}
                        >
                            <Menu size={22} />
                        </button>
                    </nav>
                </motion.header>

                {/* Mobile navigation */}
                <div
                    className={`fixed inset-0 z-[60] transition-all duration-300 lg:hidden ${open ? "visible" : "invisible"
                        }`}
                >
                    {/* Overlay */}
                    <div
                        onClick={() => setOpen(false)}
                        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"
                            }`}
                    />

                    {/* Slide-in panel */}
                    <aside
                        className={`absolute right-0 top-0 flex h-full w-72 flex-col gap-2 bg-white p-6 shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"
                            }`}
                    >
                        <button
                            type="button"
                            aria-label="Close menu"
                            onClick={() => setOpen(false)}
                            className="mb-4 self-end text-gray-900"
                        >
                            <X size={26} />
                        </button>

                        {links.map(([name, href], i) => (
                            <motion.a
                                key={href}
                                href={href}
                                onClick={(e) => go(e, href)}
                                initial={false}
                                animate={
                                    open ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }
                                }
                                transition={{
                                    duration: 0.3,
                                    delay: open ? 0.15 + i * 0.07 : 0,
                                }}
                                className={`rounded-full px-5 py-3 font-medium ${active === href
                                    ? "bg-gradient-to-b from-[#4a90f5] to-[#2455c3] text-white"
                                    : "text-gray-700 hover:bg-gray-100"
                                    }`}
                            >
                                {name}
                            </motion.a>
                        ))}
                    </aside>
                </div>
            </div>
        </MotionConfig>
    );
}