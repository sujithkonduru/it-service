import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "motion/react";
import { ArrowUpRight, Layers, Menu, X } from "lucide-react";
import logo1 from '../assets/navbar/logo1.png'
import logo2 from '../assets/navbar/logo2.png'

const links = [
    ["Home", "#home"],
    ["Services", "#services"],
    ["Products", "#products"],
    ["Clients", "#clients"],
    ["Contact", "#contact"],
];

// Contact is shown as the button on the right
const menuLinks = links.slice(0, -1);

// fade in from the top, "delay" controls the order
const dropIn = (delay) => ({
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState("#home");
    const [open, setOpen] = useState(false);
    const [slider, setSlider] = useState({ left: 0, width: 0 });
    const listRef = useRef(null);
    const itemRefs = useRef({});

    // white background on scroll + highlight the section on screen
    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 130);

            let current = "#home";
            links.forEach(([, href]) => {
                const el = document.querySelector(href);
                if (el && el.getBoundingClientRect().top <= 120) current = href;
            });

            const atBottom =
                window.scrollY > 0 &&
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 2;
            if (atBottom && document.querySelector("#contact")) current = "#contact";

            setActive(current);
        };

        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // move the blue slider under the active link
    useLayoutEffect(() => {
        const move = () => {
            const el = itemRefs.current[active];
            setSlider(
                el
                    ? { left: el.offsetLeft, width: el.offsetWidth }
                    : { left: 0, width: 0 }
            );
        };

        move();
        const observer = new ResizeObserver(move);
        observer.observe(listRef.current);
        return () => observer.disconnect();
    }, [active]);

    // mobile menu: close with Esc and stop page scrolling behind it
    useEffect(() => {
        if (!open) return;
        const onKey = (e) => e.key === "Escape" && setOpen(false);
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [open]);

    const go = (href) => {
        setActive(href);
        setOpen(false);
    };

    return (
        <MotionConfig reducedMotion="user">
            <div style={{ fontFamily: "'Inter Tight', Inter, sans-serif" }}>
                <motion.header
                    initial={{ y: -100 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${scrolled ? "bg-white py-3 shadow-md" : "bg-transparent py-3"
                        }`}
                >
                    <nav className="mx-auto flex w-full items-center justify-between px-4 lg:w-[95%] lg:px-0">
                        {/* logo */}
                        <motion.a
                            {...dropIn(0.2)}
                            href="#home"
                            onClick={() => go("#home")}
                            className="flex items-center gap-3"
                        >
                            <span
                                className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors`}
                            >
                                {scrolled ? <img className="w-11 h-11" src={logo2} alt="Error" /> : <img className="w-11 h-11" src={logo1} alt="Error" />}
                            </span>
                            <span
                                className={`text-lg font-semibold tracking-tight transition-colors ${scrolled ? "text-gray-900" : "text-white"
                                    }`}
                            >
                                STACKENZO IT
                            </span>
                        </motion.a>

                        {/* desktop links with slider */}
                        <motion.ul
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                            ref={listRef}
                            className={`relative hidden items-center rounded-full p-1 lg:flex ${scrolled ? "bg-gray-100" : "bg-white"
                                }`}
                        >
                            <span
                                aria-hidden="true"
                                className="absolute bottom-1 flex justity-center items-center top-1 rounded-full bg-gradient-to-b from-[#4a90f5] to-[#2455c3] transition-all duration-500 ease-out"
                                style={slider}
                            />
                            {menuLinks.map(([name, href], i) => (
                                <motion.li
                                    key={href}
                                    ref={(el) => (itemRefs.current[href] = el)}
                                    {...dropIn(0.5 + i * 0.1)}
                                >
                                    <a
                                        href={href}
                                        onClick={() => go(href)}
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

                        {/* contact button */}
                        <motion.div {...dropIn(0.8)} className="hidden lg:block">
                            <a
                                href="#contact"
                                onClick={() => go("#contact")}
                                className="group hidden items-center gap-2 rounded-full bg-gradient-to-b from-[#3a4150] to-[#0b0d12] px-6 py-3 text-[0.95rem] font-medium text-white transition hover:shadow-lg lg:inline-flex"
                            >
                                Contact
                                <ArrowUpRight
                                    size={17}
                                    className="transition-transform group-hover:rotate-45"
                                />
                            </a>
                        </motion.div>

                        {/* mobile menu button */}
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

                {/* mobile slide-in menu */}
                <div
                    className={`fixed inset-0 z-[60] transition-all duration-300 lg:hidden ${open ? "visible" : "invisible"
                        }`}
                >
                    <div
                        onClick={() => setOpen(false)}
                        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"
                            }`}
                    />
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
                                initial={false}
                                animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
                                transition={{ duration: 0.3, delay: open ? 0.15 + i * 0.07 : 0 }}
                                key={href}
                                href={href}
                                onClick={() => go(href)}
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