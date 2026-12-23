import { useEffect, useState } from "react";
import { MotionConfig, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import {
    ArrowUpRight, Play, Code2, BrainCircuit, Cloud, ShieldCheck,
    Smartphone, BarChart3, Server, PenTool,
} from "lucide-react";
import banner from "../../assets/banner/banner.png"; // change to your banner path

// fade in + slide up, "delay" controls the order
const fadeUp = (delay) => ({
    initial: { opacity: 0, y: 40, filter: "blur(10px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

// edit your services here
const services = [
    { title: "Web Development", icon: Code2 },
    { title: "AI Solutions", icon: BrainCircuit },
    { title: "Cloud Services", icon: Cloud },
    { title: "Cyber Security", icon: ShieldCheck },
    { title: "Mobile Apps", icon: Smartphone },
    { title: "Data Analytics", icon: BarChart3 },
    { title: "DevOps", icon: Server },
    { title: "UI/UX Design", icon: PenTool },
];

const css = `
@keyframes shine { to { background-position: -200% center } }
.bn-shine { background: linear-gradient(90deg,#fff 30%,#a8e4ff 50%,#fff 70%); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: shine 4s linear infinite; }
@media (prefers-reduced-motion: reduce) { .bn-shine { animation: none; } }
`;

export default function Banner() {
    const reduce = useReducedMotion();

    // highlight moves to the next service every 2 seconds
    const [active, setActive] = useState(0);
    useEffect(() => {
        if (reduce) return;
        const id = setInterval(() => setActive((i) => (i + 1) % services.length), 2000);
        return () => clearInterval(id);
    }, [reduce]);

    // dashboard starts tilted and straightens while scrolling
    const { scrollY } = useScroll();
    const rotateX = useTransform(scrollY, [0, 400], [18, 0]);

    return (
        <MotionConfig reducedMotion="user">
            <style>{css}</style>
            <div id="home">
                <section
                    className="relative w-full overflow-hidden text-white"
                    style={{
                        fontFamily: "'Inter Tight', Inter, sans-serif",
                        background:
                            "linear-gradient(180deg,#55a8fc 0%,#4f9bfb 20%,#4688f3 45%,#3d77e4 65%,#3466d0 85%,#2B53B4 100%)",
                    }}
                >
                    {/* side glows */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background:
                                "radial-gradient(ellipse 45% 70% at 100% 15%,#2B53B4,transparent 100%), radial-gradient(ellipse 45% 70% at 0% 100%,rgba(20,40,140,.35),transparent 100%)",
                        }}
                    />

                    {/* soft rings spreading from the top */}
                    <div className="absolute inset-0 pointer-events-none">
                        {[0, 1, 2].map((i) => (
                            <motion.span
                                key={i}
                                className="absolute left-1/2 top-[260px] -ml-[350px] -mt-[350px] h-[700px] w-[700px] rounded-full border border-white/30"
                                initial={{ scale: 0.3, opacity: 0 }}
                                animate={reduce ? { opacity: 0 } : { scale: [0.3, 2], opacity: [0, 0.7, 0] }}
                                transition={{ duration: 9, delay: i * 3, repeat: Infinity, ease: "linear" }}
                            />
                        ))}
                    </div>

                    {/* light rays, slowly swaying */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0.6, 1], x: ["0%", "3%", "-3%", "0%"] }}
                        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-y-0 -inset-x-[5%] pointer-events-none"
                        style={{
                            background:
                                "conic-gradient(from 0deg at 50% -30%,transparent 118deg,rgba(140,215,255,.30) 126deg,transparent 134deg,transparent 141deg,rgba(140,215,255,.22) 147deg,transparent 153deg,transparent 162deg,rgba(150,220,255,.28) 169deg,transparent 176deg,transparent 184deg,rgba(150,220,255,.24) 191deg,transparent 198deg,transparent 207deg,rgba(140,215,255,.30) 214deg,transparent 221deg,transparent 227deg,rgba(140,215,255,.28) 235deg,transparent 243deg)",
                            filter: "blur(14px)",
                            WebkitMaskImage: "linear-gradient(180deg,#000 40%,transparent 95%)",
                            maskImage: "linear-gradient(180deg,#000 40%,transparent 95%)",
                        }}
                    />

                    <div className="relative z-10 flex flex-col justify-center items-center px-4 pt-28 text-center">
                        {/* heading */}
                        <h1 className="font-space text-5xl sm:text-7xl lg:text-[6.8rem] font-medium leading-[1.1] tracking-[-0.02em]">
                            <motion.span className="block" {...fadeUp(0.2)}>
                                Turning ideas into
                            </motion.span>
                            <motion.span className="block" {...fadeUp(0.35)}>
                                <span className="bn-shine inline-block pb-2">intelligence</span>
                            </motion.span>
                        </h1>

                        <motion.p
                            {...fadeUp(0.55)}
                            className="mt-4 max-w-[520px] text-base sm:text-lg leading-relaxed text-white/75"
                        >
                            We build intelligent software, AI-powered products, and
                            dependable digital infrastructure.
                        </motion.p>

                        {/* buttons */}
                        <motion.div
                            {...fadeUp(0.7)}
                            className="mt-4 flex flex-wrap items-center justify-center gap-4"
                        >
                            <button className="group inline-flex h-14 cursor-pointer items-center gap-5 rounded-full bg-white pl-7 pr-1.5 text-base font-medium text-black transition-all duration-300 hover:shadow-lg hover:shadow-blue-900/30">
                                Contact Us
                                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#4a9cf8] to-[#2b5fd0] transition-transform duration-500 group-hover:rotate-45">
                                    <ArrowUpRight size={20} className="text-white" />
                                </span>
                            </button>

                            <button className="inline-flex h-14 cursor-pointer items-center gap-3 rounded-full border border-white/30 bg-white/10 px-7 text-base font-medium backdrop-blur-xl transition-all duration-300 hover:bg-white/20 active:scale-95">
                                <span className="relative flex">
                                    <span className="absolute inset-0 animate-ping rounded-full bg-white/60 motion-reduce:animate-none" />
                                    <Play size={15} fill="currentColor" className="relative" />
                                </span>
                                Watch Our Web
                            </button>
                        </motion.div>

                        {/* dashboard inside a glass frame, cut off at the bottom */}
                        <motion.div
                            style={{ rotateX, transformPerspective: 1200 }}
                            initial={{ opacity: 0, y: 120, scale: 0.94 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 1.1, delay: 1, ease: [0.22, 1, 0.36, 1] }}
                            className="mt-10 w-full max-w-[1100px] lg:w-[90%] rounded-t-3xl border border-b-0 border-white/25 px-2 pt-2 sm:px-5 sm:pt-5 backdrop-blur-xl"
                        >
                            <div className="h-[220px] sm:h-[320px] lg:h-[400px] overflow-hidden rounded-t-2xl">
                                <img
                                    src={banner}
                                    alt="Dashboard"
                                    className="h-full w-full object-cover object-left-top"
                                />
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>
        </MotionConfig>
    );
}