import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useInView, useMotionTemplate, useMotionValue } from "motion/react";
import { Check } from "lucide-react";
import ServiceCore from "../ServiceCore";

const AUTO_DELAY = 10; // seconds

// which 3D shape each service shows (position in SHAPES inside ServiceCore)
const SHAPE = { website: 3, mobile: 4, iot: 2, network: 0, ai: 1, custom: 5 };

const services = [
    {
        id: "website", number: "01", category: "DIGITAL EXPERIENCES", title: "Website Development",
        description: "We create scalable, high-performance websites that turn ideas into engaging digital experiences.",
        benefits: ["Responsive on phone, tablet and desktop", "Fast loading and search-friendly pages", "Easy content updates", "Support after launch"],
        features: ["Modern web applications", "Business websites & portals", "E-commerce platforms", "Custom web solutions"],
    },
    {
        id: "mobile", number: "02", category: "MOBILE TECHNOLOGY", title: "Mobile Applications",
        description: "We build intuitive mobile applications that connect people, services and businesses through seamless digital experiences.",
        benefits: ["Clean, simple app screens", "Testing on real devices", "App store publishing help", "Updates after launch"],
        features: ["Android applications", "iOS applications", "Cross-platform development", "Mobile app integrations"],
    },
    {
        id: "iot", number: "03", category: "INTELLIGENT SYSTEMS", title: "Embedded Systems & IoT",
        description: "We connect intelligent hardware, sensors and software to create smarter, automated and connected solutions.",
        benefits: ["Working prototype before full build", "Live sensor data on a dashboard", "Remote monitoring and alerts", "Setup and handover guidance"],
        features: ["Embedded development", "IoT device integration", "Sensor-based automation", "Hardware-software solutions"],
    },
    {
        id: "network", number: "04", category: "CONNECTED INFRASTRUCTURE", title: "Networking & Infrastructure",
        description: "We design reliable network infrastructure that keeps systems connected, secure and performing at their best.",
        benefits: ["Network plan for your site", "Secure setup and access control", "Backup and recovery planning", "Ongoing health checks"],
        features: ["Network architecture", "Server infrastructure", "Cloud & system integration", "Infrastructure monitoring"],
    },
    {
        id: "ai", number: "05", category: "INTELLIGENT AUTOMATION", title: "AI Agents & Automation",
        description: "We build intelligent AI agents that reason, interact with tools, automate workflows and transform how businesses operate.",
        benefits: ["Agents built around your workflow", "Human approval for key actions", "Connections to your existing tools", "Monitoring and improvement"],
        features: ["Autonomous AI agents", "Multi-agent systems", "Business workflow automation", "LLM & tool integrations"],
    },
    {
        id: "custom", number: "06", category: "INNOVATION & ENGINEERING", title: "Custom Solutions",
        description: "We engineer tailored technology solutions that solve complex business challenges and bring ambitious ideas to life.",
        benefits: ["Requirement study and planning", "A solution designed for your business", "Step-by-step delivery with demos", "Training and support"],
        features: ["Business automation", "AI-powered applications", "Custom software platforms", "Technology consulting"],
    },
];

// slides up on page load. No opacity: 0, so the content can never stay hidden
const reveal = (delay = 0) => ({
    initial: { y: 50 },
    animate: { y: 0 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

// ---------- LEFT: animated visual ----------
function ServiceVisual({ service }) {
    return (
        <motion.div
            initial={{ x: -50 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.8 }}
            className="particle-visual relative isolate h-full min-h-[550px] overflow-hidden rounded-3xl border border-[#2B53B4]/15 bg-white shadow-[0_20px_60px_rgba(43,83,180,0.12)] lg:min-h-[500px]"
        >
            {/* breathing light */}
            <motion.div
                aria-hidden="true"
                animate={{ scale: [1, 1.25, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-[22%] rounded-full bg-[#55B1FC]/25 blur-[80px]"
            />

            <div className="absolute inset-0">
                <ServiceCore active={SHAPE[service.id]} />
            </div>

            {/* rotating rings with orbiting dots */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                {[
                    { id: 1, duration: 18, turn: 360, style: "border-dashed border-[#2B53B4]/40" },
                    { id: 2, duration: 28, turn: -360, style: "border-[#55B1FC]/50" },
                    { id: 3, duration: 40, turn: 360, style: "border-[#2B53B4]/15" },
                ].map((ring) => (
                    <motion.div
                        key={ring.id}
                        animate={{ rotate: ring.turn }}
                        transition={{ duration: ring.duration, repeat: Infinity, ease: "linear" }}
                        className={`absolute aspect-square max-h-[94%] w-[94%] rounded-full border ${ring.style}`}
                    >
                        <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-[#55B1FC] shadow-[0_0_16px_4px_#2B53B4]" />
                    </motion.div>
                ))}

                {/* pulse wave each time the service changes */}
                <motion.div
                    key={service.id}
                    initial={{ scale: 0.2, opacity: 0.9 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                    className="absolute aspect-square w-1/2 rounded-full border-2 border-[#2B53B4]"
                />
            </div>

            {/* scanning light */}
            <motion.div
                aria-hidden="true"
                animate={{ top: ["0%", "100%"] }}
                transition={{ duration: 4.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                className="pointer-events-none absolute inset-x-8 h-px bg-gradient-to-r from-transparent via-[#55B1FC] to-transparent shadow-[0_0_20px_3px_#55B1FC80]"
            />

            {/* corner brackets */}
            {["left-4 top-4 border-l-2 border-t-2", "right-4 top-4 border-r-2 border-t-2", "bottom-4 left-4 border-b-2 border-l-2", "bottom-4 right-4 border-b-2 border-r-2"].map((corner) => (
                <span key={corner} aria-hidden="true" className={`pointer-events-none absolute h-6 w-6 border-[#2B53B4]/60 ${corner}`} />
            ))}

            {/* big number and category */}
            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={service.id}
                    initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
                    transition={{ duration: 0.35 }}
                    className="pointer-events-none absolute bottom-7 left-7 right-7"
                >
                    <span className="block text-5xl font-bold text-[#2B53B4] sm:text-7xl">{service.number}</span>
                    <span className="mt-1 block text-[10px] font-semibold tracking-[0.25em] text-[#6B6B6B] sm:text-xs">
                        {service.category}
                    </span>
                </motion.div>
            </AnimatePresence>
        </motion.div>
    );
}

// ---------- RIGHT: content of the clicked button ----------
function ServiceContent({ service, autoPlay }) {
    // light that follows the mouse
    const x = useMotionValue(-300);
    const y = useMotionValue(-300);
    const spotlight = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, rgba(85,177,252,0.2), transparent 70%)`;

    const handleMove = (event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set(event.clientX - rect.left);
        y.set(event.clientY - rect.top);
    };

    return (
        <motion.div
            initial={{ x: 60 }}
            animate={{ x: 0 }}
            whileHover={{ x: -6 }}
            onPointerMove={handleMove}
            onPointerLeave={() => { x.set(-300); y.set(-300); }}
            className="relative flex h-full flex-col justify-center overflow-hidden rounded-3xl border border-[#2B53B4]/20 bg-white p-6 lg:min-h-[500px] shadow-[0_0_45px_rgba(43,83,180,0.14)] sm:p-10"
        >
            <motion.div aria-hidden="true" style={{ background: spotlight }} className="pointer-events-none absolute inset-0" />

            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={service.id}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="relative overflow-hidden"
                >
                    <h3 className="text-3xl font-semibold text-[#111827] sm:text-4xl">{service.title}</h3>
                    <p className="mt-4 text-base leading-8 text-[#6B6B6B] sm:text-lg">{service.description}</p>

                    <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {service.features.map((feature, index) => (
                            <motion.div
                                key={feature}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.15 + index * 0.08 }}
                                className="flex items-center gap-3"
                            >
                                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2B53B4] shadow-[0_0_10px_2px_#55B1FC]" />
                                <span className="text-base text-[#374151]">{feature}</span>
                            </motion.div>
                        ))}
                    </div>

                    <div className="mt-8 rounded-2xl bg-[#E8F0FC] p-5">
                        <h4 className="text-lg font-semibold text-[#2B53B4]">What you get</h4>
                        <ul className="mt-3 space-y-2">
                            {service.benefits.map((benefit) => (
                                <li key={benefit} className="flex items-center gap-3 text-base text-[#374151]">
                                    <Check className="h-4 w-4 shrink-0 text-[#2B53B4]" strokeWidth={3} />
                                    {benefit}
                                </li>
                            ))}
                        </ul>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* time left before the next service */}
            {autoPlay && (
                <motion.span
                    key={service.id}
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTO_DELAY, ease: "linear" }}
                    className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-[#2B53B4] to-[#55B1FC]"
                />
            )}
        </motion.div>
    );
}

function SectionServices() {
    const [activeService, setActiveService] = useState(services[0]);

    const [isDesktop, setIsDesktop] = useState(false);
    const sectionRef = useRef(null);
    const isVisible = useInView(sectionRef, { amount: 0.15 });

    // auto change only on large screens, so the page doesn't jump on phones
    useEffect(() => {
        const query = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
        const update = () => setIsDesktop(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);

    const autoPlay = isDesktop && isVisible;

    // the timer restarts whenever the selected service changes
    useEffect(() => {
        if (!autoPlay) return;

        const timer = setTimeout(() => {
            const index = services.findIndex((service) => service.id === activeService.id);
            setActiveService(services[(index + 1) % services.length]);
        }, AUTO_DELAY * 1000);

        return () => clearTimeout(timer);
    }, [autoPlay, activeService]);

    return (
        <MotionConfig reducedMotion="user">
            <section ref={sectionRef} id="services" className="relative w-full overflow-hidden bg-white px-4 py-[60px] sm:px-8 lg:px-[70px] lg:py-[80px]">
                <div className="mx-auto w-full max-w-7xl">
                    {/* Heading */}
                    <div className="flex flex-col items-center justify-center mb-[50px]">
                        <motion.div {...reveal()} className="flex items-center gap-2 rounded-full bg-[#E8F0FC] py-2 pl-2 pr-3 text-[0.9rem] font-semibold text-[#111827]">
                            <div className="flex h-[35px] w-[35px] items-center justify-center rounded-full bg-gradient-to-r from-[#2B53B4] to-[#55B1FC]">
                                <Check className="h-4 w-4 text-white" strokeWidth={3} />
                            </div>
                            <span>Our<span className="text-[#2B53B4]">Capabilities</span></span>
                        </motion.div>

                        <motion.h1 {...reveal(0.1)} className="mt-8 text-center text-4xl font-semibold text-[#111827] sm:text-5xl xl:text-6xl">
                            Technology that
                            <span className="animate-pulse text-[#2B53B4]"> moves you forward.
                            </span>
                        </motion.h1>
                        <motion.p {...reveal(0.2)} className="mt-6 max-w-[500px] text-center text-[#6B6B6B]">
                            From digital experiences to intelligent systems, we engineer technology that transforms ideas into impact.
                        </motion.p>
                    </div>

                    {/* Buttons */}
                    <motion.div {...reveal(0.3)} className="mt-10 flex flex-wrap justify-center gap-3">
                        {services.map((service) => {
                            const active = service.id === activeService.id;
                            return (
                                <motion.button
                                    key={service.id}
                                    type="button"
                                    onClick={() => setActiveService(service)}
                                    aria-pressed={active}
                                    whileHover={{ y: -3 }}
                                    whileTap={{ scale: 0.96 }}
                                    className={`cursor-pointer rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors duration-300 sm:px-5 sm:text-sm ${active
                                        ? "border-transparent bg-gradient-to-r from-[#2B53B4] to-[#55B1FC] text-white shadow-[0_0_22px_rgba(43,83,180,0.35)]"
                                        : "border-[#2B53B4]/20 bg-white text-[#2B53B4] hover:bg-[#E8F0FC]"
                                        }`}
                                >
                                    {service.title}
                                </motion.button>
                            );
                        })}
                    </motion.div>

                    {/* Animation left, content right */}
                    <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-10">
                        <div className="min-w-0">
                            <ServiceVisual service={activeService} />
                        </div>
                        <div className="min-w-0">
                            <ServiceContent service={activeService} autoPlay={autoPlay} />
                        </div>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}

export default SectionServices;