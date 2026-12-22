import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const DURATION = 2000; // how long the logo animates before the zoom (ms)

const word = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } } };
const item = {
    hidden: { opacity: 0, y: 40, rotateX: -90, filter: "blur(10px)" },
    show: {
        opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)",
        transition: { type: "spring", stiffness: 220, damping: 16 },
    },
};

export default function IntroLoader() {
    const [visible, setVisible] = useState(true); // true again on every refresh
    const reduced = useReducedMotion();

    useEffect(() => {
        const timer = setTimeout(() => setVisible(false), DURATION);
        return () => clearTimeout(timer);
    }, []);

    // no scrolling while the intro is on screen
    useEffect(() => {
        if (!visible) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = previous; };
    }, [visible]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key="intro"
                    role="status"
                    aria-label="Loading Stackenzo"
                    exit={{ opacity: 0, transition: { duration: 0.45, delay: reduced ? 0 : 0.35 } }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#0B0B0D]"
                >
                    {/* glow */}
                    <motion.div
                        initial={{ scale: 0.3, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1.4, ease: "easeOut" }}
                        className="absolute h-72 w-72 rounded-full bg-[#EB5C29]/25 blur-[90px] sm:h-96 sm:w-96"
                    />

                    {/* two arcs spinning around the logo */}
                    {!reduced && [
                        { size: "h-64 w-64 sm:h-96 sm:w-96", turn: 360, color: "border-t-[#EB5C29] border-b-[#EB5C29]/30" },
                        { size: "h-72 w-72 sm:h-[28rem] sm:w-[28rem]", turn: -360, color: "border-l-[#FFB17C]/70 border-r-[#FFB17C]/15" },
                    ].map((ring) => (
                        <motion.span
                            key={ring.size}
                            initial={{ scale: 0.5, opacity: 0, rotate: 0 }}
                            animate={{ scale: 1, opacity: 1, rotate: ring.turn }}
                            exit={{ scale: 3, opacity: 0, transition: { duration: 0.6 } }}
                            transition={{
                                rotate: { duration: 2.4, repeat: Infinity, ease: "linear" },
                                default: { duration: 0.8 },
                            }}
                            className={`absolute rounded-full border border-transparent ${ring.size} ${ring.color}`}
                        />
                    ))}

                    {/* logo: zooms towards the viewer on the way out */}
                    <motion.div
                        initial="hidden"
                        animate="show"
                        exit={reduced ? undefined : { scale: 16, opacity: 0, transition: { duration: 0.8, ease: [0.7, 0, 0.84, 0] } }}
                        className="relative flex flex-col items-center"
                    >
                        <motion.span
                            variants={word}
                            className="flex text-5xl font-extrabold tracking-tight text-[#EB5C29] [perspective:600px] sm:text-7xl"
                        >
                            {"Stackenzo".split("").map((letter, i) => (
                                <motion.span key={i} variants={item} className="inline-block">
                                    {letter}
                                </motion.span>
                            ))}
                        </motion.span>

                        <motion.span
                            initial={{ opacity: 0, letterSpacing: "1em" }}
                            animate={{ opacity: 1, letterSpacing: "0.45em" }}
                            transition={{ delay: 0.9, duration: 0.7 }}
                            className="mt-2 whitespace-nowrap pl-[0.45em] text-[11px] text-zinc-400 sm:text-sm"
                        >
                            IT DEPARTMENT
                        </motion.span>

                        {/* loading line */}
                        <span className="mt-6 h-[2px] w-40 overflow-hidden rounded-full bg-white/10 sm:w-56">
                            <motion.span
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: DURATION / 1000, ease: "easeInOut" }}
                                className="block h-full origin-left bg-gradient-to-r from-[#EB5C29] to-[#FFB17C]"
                            />
                        </span>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}