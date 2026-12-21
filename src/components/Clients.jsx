import { MotionConfig, motion } from "motion/react";
import { Star, User, Users } from "lucide-react";


const placeholder = (topic) => ({
    topic,
    quote: `Placeholder: your client's own words about ${topic} will go here.`,
    name: "Client name",
    role: "Role, Organisation",
    rating: 5,
    photo: null,
});

// top row: services (moves left)
const topRow = [
    "Website Development",
    "Mobile Applications",
    "Embedded Systems & IoT",
    "Networking & Infrastructure",
    "AI Agents & Automation",
    "Custom Solutions",
].map(placeholder);

// bottom row: products (moves right)
const bottomRow = [
    "Stackenzo EyeVision",
    "Hospital Management System",
    "School Management System",
    "Human Resource Management",
    "Billing Software",
].map(placeholder);

// fade up when it comes on screen (on refresh or on scroll)
const reveal = (delay = 0, x = 0) => ({
    initial: { opacity: 0, y: x ? 0 : 40, x },
    whileInView: { opacity: 1, y: 0, x: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
});

function Card({ topic, quote, name, role, rating, photo }) {
    return (
        <article className="flex h-full w-[300px] flex-col rounded-3xl bg-white p-6 text-left text-gray-900 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-900/30 sm:w-[400px] sm:p-7">
            <div className="flex gap-2" role="img" aria-label={`${rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                        key={n}
                        size={24}
                        className={n <= rating ? "fill-[#FACC15] text-[#FACC15]" : "text-gray-300"}
                    />
                ))}
            </div>

            <p className="mt-5 text-base leading-relaxed sm:text-lg">“{quote}”</p>

            <div className="mt-auto flex items-center gap-3 pt-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E8F0FC] text-[#2B53B4]">
                    {photo ? (
                        <img src={photo} alt={name} className="h-full w-full object-cover" />
                    ) : (
                        <User size={20} />
                    )}
                </span>
                <div>
                    <h3 className="font-semibold leading-tight">{name}</h3>
                    <p className="text-sm text-gray-500">{role} · {topic}</p>
                </div>
            </div>
        </article>
    );
}

function MarqueeRow({ items, reverse = false, duration = 40 }) {
    return (
        <div className="mq overflow-hidden py-3">
            <div
                className="mq-track flex w-max"
                style={{
                    animationDuration: `${duration}s`,
                    animationDirection: reverse ? "reverse" : "normal",
                }}
            >
                {/* the list is drawn twice so the loop has no gap */}
                {[0, 1].map((copy) => (
                    <div key={copy} className="flex" aria-hidden={copy === 1}>
                        {items.map((item) => (
                            <div key={item.topic} className="pr-5">
                                <Card {...item} />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function Clients() {
    return (
        <MotionConfig reducedMotion="user">
            <style>{`
                @keyframes mq-left {
                    from { transform: translateX(0); }
                    to { transform: translateX(-50%); }
                }
                .mq-track { animation: mq-left linear infinite; }
                @media (hover: hover) {
                    .mq:hover .mq-track { animation-play-state: paused; }
                }
                @media (prefers-reduced-motion: reduce) {
                    .mq { overflow-x: auto; }
                    .mq-track { animation: none; }
                }
            `}</style>

            <section
                id="clients"
                className="bg-white"
                style={{ fontFamily: "'Inter Tight', Inter, sans-serif" }}
            >
                <div className="relative overflow-hidden bg-gradient-to-tr from-[#2B53B4] via-[#2B53B4] to-[#48a2f8] pb-[80px] pt-[80px] text-center text-white">
                    {/* faint square grid */}
                    <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(255,255,255,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.08) 1px,transparent 1px)",
                            backgroundSize: "80px 80px",
                            maskImage: "linear-gradient(180deg,#000,transparent 60%)",
                            WebkitMaskImage: "linear-gradient(180deg,#000,transparent 60%)",
                        }}
                    />

                    <div className="relative px-4">
                        <motion.div
                            {...reveal()}
                            className="inline-flex items-center gap-3 rounded-full bg-white/15 py-2 pl-3 pr-3 text-[0.9rem] backdrop-blur-xl"
                        >
                            <span className="w-[35px] h-[35px] bg-gradient-to-r from-[#2B53B4] to-[#55B1FC] rounded-full
                        flex justify-center items-center">
                                <Users className="w-4 h-4 text-white font-semibold" strokeWidth={3} />
                            </span>
                            Client Testimonials
                        </motion.div>

                        <motion.h2
                            {...reveal(0.1)}
                            className="mt-6 text-4xl font-semibold leading-tight tracking-[-0.02em] sm:text-5xl lg:text-6xl"
                        >
                            What Our Clients Say About Us
                        </motion.h2>

                        <motion.p
                            {...reveal(0.2)}
                            className="mx-auto mt-5 max-w-[540px] text-base leading-relaxed text-white/80 sm:text-lg"
                        >
                            Feedback from the people and organisations we engineer
                            websites, applications and intelligent systems for.
                        </motion.p>
                    </div>

                    <div className="relative mx-auto mt-12 max-w-[1600px]">
                        <motion.div {...reveal(0.1, 120)}>
                            <MarqueeRow items={topRow} duration={45} />
                        </motion.div>
                        <motion.div {...reveal(0.2, -120)} className="mt-2">
                            <MarqueeRow items={bottomRow} reverse duration={40} />
                        </motion.div>
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}