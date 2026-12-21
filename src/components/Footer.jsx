import { MotionConfig, motion } from "motion/react";
import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import logo from "../assets/navbar/logo1.png";

// put your real page links here (icons come from the Font Awesome link in index.html)
const socials = [
    { name: "LinkedIn", icon: "fa-linkedin-in", href: "#" },
    { name: "Instagram", icon: "fa-instagram", href: "#" },
    { name: "Facebook", icon: "fa-facebook-f", href: "#" },
    { name: "X", icon: "fa-x-twitter", href: "#" },
    { name: "YouTube", icon: "fa-youtube", href: "#" },
];

const buttonLink = "#contact"; // or "mailto:your@email.com"

const columns = [
    {
        title: "Company",
        links: [
            ["Home", "#home"],
            ["Services", "#services"],
            ["Products", "#products"],
            ["Clients", "#clients"],
            ["Contact", "#contact"],
        ],
    },
    {
        title: "Services",
        links: [
            "Website Development",
            "Mobile Applications",
            "Embedded Systems & IoT",
            "Networking & Infrastructure",
            "AI Agents & Automation",
            "Custom Solutions",
        ].map((name) => [name, "#services"]),
    },
    {
        title: "Products",
        links: [
            ["Stackenzo EyeVision", "/products/eyevision"],
            ["Hospital Management", "/products/hms"],
            ["School Management", "/products/sms"],
            ["HR Management", "/products/hrm"],
            ["Billing Software", "/products/billing"],
        ],
    },
];

// underline grows from the left on hover
const underline =
    "relative inline-block after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-white after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100";

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Footer() {
    return (
        <MotionConfig reducedMotion="user">
            <footer
                className="relative overflow-hidden bg-gradient-to-b from-[#2B53B4] to-[#2B53B4] text-white"
                style={{ fontFamily: "'Inter Tight', Inter, sans-serif" }}
            >
                {/* soft white line and glow on top */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[700px] max-w-full -translate-x-1/2 rounded-full bg[#2B53B4]/15 blur-[100px]" />

                <div className="relative mx-auto max-w-[1400px] px-3">
                    {/* call to action */}
                    <motion.div
                        {...reveal()}
                        className="flex flex-col items-start justify-between gap-8 border-b border-white/25 py-14 md:flex-row md:items-center"
                    >
                        <div>
                            <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">
                                Have an idea?
                                <br />
                                <span className="text-white">Let's build it together.</span>
                            </h2>
                            <p className="mt-4 max-w-[460px] text-white/90">
                                Great technology begins with a conversation. Tell us what you're imagining.
                            </p>
                        </div>

                        <a
                            href={buttonLink}
                            className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-white py-2 pl-7 pr-2 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0f2a6b]/40"
                        >
                            Start a Conversation
                            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#55B1FC] to-[#2B53B4] text-white transition-transform duration-500 group-hover:rotate-45">
                                <ArrowUpRight size={20} />
                            </span>
                        </a>
                    </motion.div>

                    <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
                        {/* logo, about and social icons */}
                        <motion.div {...reveal(0.1)}>
                            <a href="#home" className="flex items-center gap-3">
                                <img src={logo} alt="Stackenzo logo" className="h-12 w-12 object-contain" />
                                <span className="text-xl font-semibold">STACKENZO IT</span>
                            </a>
                            <p className="mt-5 max-w-[300px] leading-relaxed text-white/90">
                                Engineering ideas into reality. Building technology for tomorrow.
                            </p>
                            <p className="mt-4 flex items-center gap-2 text-sm text-white/90">
                                <MapPin size={16} className="text-white" />
                                Nellore, Andhra Pradesh, India
                            </p>

                            <div className="mt-6 flex flex-wrap gap-3">
                                {socials.map(({ name, icon, href }) => (
                                    <motion.a
                                        key={name}
                                        href={href}
                                        aria-label={name}
                                        title={name}
                                        target={href === "#" ? undefined : "_blank"}
                                        rel="noreferrer"
                                        whileHover={{ y: -6, rotate: 8 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/15 transition-colors duration-300 hover:border-transparent hover:bg-white hover:text-[#2B53B4]"
                                    >
                                        <i className={`fa-brands ${icon} text-lg`} aria-hidden="true" />
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>

                        {/* link columns */}
                        {columns.map((column, i) => (
                            <motion.nav key={column.title} {...reveal(0.2 + i * 0.1)} aria-label={column.title}>
                                <h3 className="text-lg font-semibold">{column.title}</h3>
                                <ul className="mt-5 space-y-3">
                                    {column.links.map(([name, href]) => (
                                        <li key={name}>
                                            <a href={href} className={`${underline} text-white/90 transition-colors hover:text-white`}>
                                                {name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </motion.nav>
                        ))}
                    </div>

                    {/* bottom bar */}
                    <div className="flex flex-col items-center justify-between gap-4 border-t border-white/25 py-6 text-sm text-white/85 sm:flex-row">
                        <p className="text-center">© {new Date().getFullYear()} Stackenzo Private Limited. All rights reserved.</p>
                        <button
                            type="button"
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            className="group flex cursor-pointer items-center gap-2 transition-colors hover:text-white"
                        >
                            <span className={underline}>Back to top</span>
                            <ArrowUp size={16} className="transition-transform group-hover:-translate-y-1" />
                        </button>
                    </div>
                </div>

                {/* large faded name */}
                <p aria-hidden="true" className="pointer-events-none select-none bg-gradient-to-b from-white/25 to-transparent bg-clip-text text-center text-[15vw] font-bold leading-[0.8] text-transparent">
                    STACKENZO
                </p>
            </footer>
        </MotionConfig>
    );
}