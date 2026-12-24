import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useInView } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Pause, Play } from "lucide-react";
import video1 from '../../assets/videos/video1.mp4'
import video2 from '../../assets/videos/video2.mp4'
import video3 from '../../assets/videos/video3.mp4'
import video4 from '../../assets/videos/video4.mp4'
import video5 from '../../assets/videos/video5.mp4'
// video: put your .mp4 files in public/videos. Change the video paths to match your file names.
const products = [
    {
        id: 1,
        number: "01",
        code: "VISION",
        category: "AI & COMPUTER VISION",
        title: "Stackenzo EyeVision",
        description:
            "Transform ordinary camera systems into intelligent monitoring solutions with real-time detection, visual analytics and actionable insights.",
        features: [
            "AI-powered video analytics",
            "Real-time object detection",
            "Intelligent monitoring",
        ],
        video: video1,
        link: "https://it-serviceses.vercel.app/products/eyevision",
    },
    {
        id: 2,
        number: "02",
        code: "CARE",
        category: "HEALTHCARE TECHNOLOGY",
        title: "Hospital Management System",
        description:
            "Manage hospital operations through one connected platform, covering patient registration, consultations, laboratory, pharmacy, billing and admissions.",
        features: [
            "Patient management",
            "Clinical workflows",
            "Billing & administration",
        ],
        video: video2,
        link: "https://it-serviceses.vercel.app/products/hms",
    },
    {
        id: 3,
        number: "03",
        code: "CAMPUS",
        category: "EDUCATION TECHNOLOGY",
        title: "School Management System",
        description:
            "Bring school administration, student information, staff coordination, attendance and communication together in one platform.",
        features: [
            "Student & staff management",
            "Attendance & timetables",
            "School communication",
        ],
        video: video3,
        link: "https://it-serviceses.vercel.app/products/sms",
    },
    {
        id: 4,
        number: "04",
        code: "PEOPLE",
        category: "WORKFORCE MANAGEMENT",
        title: "Human Resource Management",
        description:
            "Simplify workforce operations with employee records, attendance tracking, shift scheduling, leave management and administrative tools.",
        features: [
            "Employee management",
            "Attendance & shift tracking",
            "Leave & approvals",
        ],
        video: video4,
        link: "https://it-serviceses.vercel.app/products/hrm",
    },
    {
        id: 5,
        number: "05",
        code: "BILL",
        category: "BUSINESS AUTOMATION",
        title: "Billing Software",
        description:
            "Streamline everyday billing operations with organised invoices, transaction records and business-focused billing workflows.",
        features: [
            "Invoice management",
            "Transaction records",
            "Billing workflows",
        ],
        video: video5,
        link: "https://it-serviceses.vercel.app/products/billing",
    },
];

// your video, with play/pause and a progress bar
function Player({ product }) {
    const videoRef = useRef(null);
    const barRef = useRef(null);
    const inView = useInView(videoRef, { amount: 0.4 });
    const [paused, setPaused] = useState(false);
    const [failed, setFailed] = useState(false);

    // play when on screen. Also called again when the file finishes loading after a refresh
    const sync = () => {
        const video = videoRef.current;
        if (!video) return;
        video.muted = true; // browsers only autoplay muted videos
        if (inView && !paused) video.play().catch(() => { });
        else video.pause();
    };

    useEffect(sync, [inView, paused]);

    return (
        <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#0B1224]">
            <video
                ref={videoRef}
                src={product.video}
                muted
                loop
                playsInline
                autoPlay={!paused}
                preload="auto"
                onLoadedData={sync}
                aria-label={`${product.title} video`}
                onError={() => setFailed(true)}
                onTimeUpdate={(e) => {
                    if (barRef.current) barRef.current.style.transform = `scaleX(${e.target.currentTime / e.target.duration || 0})`;
                }}
                className="h-full w-full object-contain"
            />
            {failed ? (
                <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-white/70">
                    This video could not load. Check the file in src/assets/videos.
                </p>
            ) : (
                <>
                    <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play" : "Pause"} className="absolute bottom-4 left-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#2B53B4] shadow-lg">
                        {paused ? <Play size={16} /> : <Pause size={16} />}
                    </button>
                    <span className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
                        <span ref={barRef} style={{ transform: "scaleX(0)" }} className="block h-full origin-left bg-[#55B1FC]" />
                    </span>
                </>
            )}
        </div>
    );
}

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.39, 1] },
});

// one slide
function ProductCard({ product, active }) {
    return (
        // hidden slides can't be clicked or reached with the keyboard
        <article ref={(el) => el && (el.inert = !active)} className="relative flex w-full shrink-0 flex-col justify-center overflow-hidden bg-gradient-to-br from-[#2B53B4] to-[#3D7DDA] p-6 text-white sm:p-8 xl:p-10">
            {/* <span aria-hidden="true" className="absolute right-6 top-4 text-7xl font-bold text-white/15 sm:text-8xl">
                {product.number}
            </span> */}

            <motion.div animate={{ opacity: active ? 1 : 0, x: active ? 0 : 40 }} transition={{ duration: 0.5, delay: active ? 0.15 : 0 }} className="relative">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold tracking-[0.12em]">{product.category}</span>
                <h3 className="mt-4 text-balance text-2xl font-semibold leading-tight sm:text-3xl">{product.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">{product.description}</p>
                <ul className="mt-6 flex flex-col gap-3">
                    {product.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3 text-sm font-medium">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#2B53B4]">
                                <Check size={14} strokeWidth={3} />
                            </span>
                            {feature}
                        </li>
                    ))}
                </ul>
                <a href={product.link} target="_blank" rel="noreferrer" className="group mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#2B53B4]">
                    Explore product
                    <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
                </a>
            </motion.div>
        </article>
    );
}

function OurProducts() {
    const [active, setActive] = useState(0);
    const product = products[active];

    const go = (index) => setActive((index + products.length) % products.length); // loops around

    // swipe left or right on touch screens
    const swipe = (_, info) => {
        if (Math.abs(info.offset.x) > 50 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) {
            go(active + (info.offset.x < 0 ? 1 : -1));
        }
    };

    const arrow = "flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#2B53B4] text-[#2B53B4] transition-colors hover:bg-[#2B53B4] hover:text-white";

    return (
        <MotionConfig reducedMotion="user">
            <section id="products" className="relative w-full overflow-hidden bg-white px-4 py-14 text-[#0B1224] sm:px-8 sm:py-[80px] lg:px-[70px]">
                <div className="flex flex-col items-center">
                    <motion.div {...reveal()} className="flex items-center gap-2 rounded-full bg-[#E8F0FC] py-2 pl-2 pr-3 text-[0.9rem] font-semibold">
                        <div className="flex h-[35px] w-[35px] items-center justify-center rounded-full bg-gradient-to-r from-[#2B53B4] to-[#55B1FC]">
                            <Check className="h-4 w-4 text-white" strokeWidth={3} />
                        </div>
                        <span>Our <span className="text-[#2B53B4]">Products</span></span>
                    </motion.div>
                    <motion.h2 {...reveal(0.1)} className="mt-8 text-balance text-center text-3xl font-semibold sm:text-5xl xl:text-6xl">
                        Software built for <span className="animate-pulse text-[#2B53B4] motion-reduce:animate-none">real-world impact</span>
                    </motion.h2>
                    <motion.p {...reveal(0.2)} className="mt-6 max-w-[500px] text-center text-[#6B6B6B]">
                        Discover our technology products designed to simplify operations, connect people and help organisations work smarter.
                    </motion.p>
                </div>

                {/* video and slider side by side */}
                <div className="mx-auto mt-10 grid max-w-[1300px] gap-6 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
                    <div className="aspect-video min-w-0 rounded-3xl bg-gradient-to-br from-[#E8F0FC] to-[#cfe0fb] p-2 shadow-xl shadow-blue-900/10 sm:p-4 lg:aspect-auto lg:h-[520px]">
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.div key={product.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.25 }} className="h-full">
                                <Player product={product} />
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* all cards sit in one row; the row slides */}
                    <motion.div onPanEnd={swipe} style={{ touchAction: "pan-y" }} className="min-w-0 overflow-hidden rounded-3xl shadow-2xl shadow-blue-600/30 lg:h-[520px]">
                        <motion.div className="flex h-full" initial={false} animate={{ x: `-${active * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }}>
                            {products.map((item, index) => (
                                <ProductCard key={item.id} product={item} active={active === index} />
                            ))}
                        </motion.div>
                    </motion.div>
                </div>

                {/* arrows and dots */}
                <div className="mt-8 flex items-center justify-center gap-4">
                    <motion.button type="button" aria-label="Previous product" whileTap={{ scale: 0.9 }} onClick={() => go(active - 1)} className={arrow}>
                        <ArrowLeft size={20} />
                    </motion.button>
                    <div className="flex">
                        {products.map((item, index) => (
                            <button key={item.id} type="button" aria-label={item.title} aria-current={active === index} onClick={() => go(index)} className="cursor-pointer p-1.5">
                                <span className={`block h-2.5 rounded-full transition-all duration-300 ${active === index ? "w-8 bg-[#2B53B4]" : "w-2.5 bg-[#C5D6F5]"}`} />
                            </button>
                        ))}
                    </div>
                    <motion.button type="button" aria-label="Next product" whileTap={{ scale: 0.9 }} onClick={() => go(active + 1)} className={arrow}>
                        <ArrowRight size={20} />
                    </motion.button>
                </div>
            </section>
        </MotionConfig>
    );
}

export default OurProducts;