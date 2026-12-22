import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

const rings = [
    { inset: "0%", rx: 68, ry: 0, speed: 9, dot: "#FFB17C" },
    { inset: "6%", rx: 62, ry: 58, speed: 12, dot: "#EB5C29" },
    { inset: "6%", rx: 62, ry: -58, speed: 15, dot: "#FED7AA" },
];

const chips = [
    { label: "AI products", pos: "left-0 top-[12%]", delay: 0 },
    { label: "Software", pos: "right-0 top-[30%]", delay: 1.2 },
    { label: "Infrastructure", pos: "left-[8%] bottom-[8%]", delay: 2.4 },
];

export default function HeroCore() {
    const [pulses, setPulses] = useState([]);
    const px = useMotionValue(0);
    const py = useMotionValue(0);
    const x = useSpring(px, { stiffness: 80, damping: 15 });
    const y = useSpring(py, { stiffness: 80, damping: 15 });
    const rotateY = useTransform(x, [-0.5, 0.5], [-28, 28]);
    const rotateX = useTransform(y, [-0.5, 0.5], [22, -22]);

    const move = (e) => {
        const r = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - r.left) / r.width - 0.5);
        py.set((e.clientY - r.top) / r.height - 0.5);
    };

    const reset = () => {
        px.set(0);
        py.set(0);
    };

    return (
        <motion.div
            onPointerMove={move}
            onPointerLeave={reset}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex min-h-[380px] items-center justify-center sm:min-h-[500px]"
            style={{ perspective: 1000 }}
        >
            {/* Breathing glow */}
            <motion.div
                className="absolute h-72 w-72 rounded-full bg-[#EB5C29]/25 blur-[90px] sm:h-96 sm:w-96"
                animate={{ scale: [1, 1.25, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 5, repeat: Infinity }}
            />

            <motion.div
                className="relative aspect-square w-64 sm:w-80 lg:w-96"
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            >
                {/* 3D gyroscope rings with orbiting lights */}
                {rings.map((ring, i) => (
                    <motion.div
                        key={i}
                        className="pointer-events-none absolute"
                        style={{ inset: ring.inset, rotateX: ring.rx, rotateY: ring.ry, transformStyle: "preserve-3d" }}
                    >
                        <motion.div
                            className="absolute inset-0 rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: ring.speed, repeat: Infinity, ease: "linear" }}
                            style={{
                                background: `conic-gradient(transparent 20%, ${ring.dot})`,
                                mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #000 calc(100% - 2px))",
                            }}
                        />
                        <motion.div
                            className="absolute inset-0"
                            animate={{ rotate: 360 }}
                            transition={{ duration: ring.speed, repeat: Infinity, ease: "linear" }}
                        >
                            <span
                                className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full"
                                style={{ background: ring.dot, boxShadow: `0 0 20px 6px ${ring.dot}80` }}
                            />
                        </motion.div>
                    </motion.div>
                ))}

                {/* Click the core to send a pulse */}
                <motion.button
                    type="button"
                    aria-label="Send a pulse from the core"
                    onClick={() => setPulses((p) => [...p, Date.now()])}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    animate={{ y: [0, -10, 0] }}
                    transition={{ y: { duration: 4, repeat: Infinity, ease: "easeInOut" } }}
                    className="absolute inset-[30%] cursor-pointer rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFE0C7_0%,#EB5C29_40%,#6B210D_75%,#1a0b06_100%)] shadow-[0_0_45px_#EB5C2990,0_0_120px_#EB5C2950]"
                />

                {pulses.map((id) => (
                    <motion.span
                        key={id}
                        className="pointer-events-none absolute inset-[30%] rounded-full border-2 border-[#FFB17C]"
                        initial={{ scale: 1, opacity: 1 }}
                        animate={{ scale: 3, opacity: 0 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        onAnimationComplete={() => setPulses((p) => p.filter((n) => n !== id))}
                    />
                ))}
            </motion.div>

            {/* Floating labels */}
            {chips.map((chip) => (
                <motion.div
                    key={chip.label}
                    className={`absolute ${chip.pos} rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white backdrop-blur-md`}
                    animate={{ y: [0, -14, 0] }}
                    transition={{ duration: 4, delay: chip.delay, repeat: Infinity, ease: "easeInOut" }}
                >
                    {chip.label}
                </motion.div>
            ))}
        </motion.div>
    );
}