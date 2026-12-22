
import { MotionConfig, motion } from "motion/react";
import { Star, User } from "lucide-react";

const topRow = [
    {
        quote: "The team understood our requirements perfectly. Their communication was excellent, and the final website was clean, modern, and easy to use.",
        name: "Arjun Kumar",
        role: "Business Owner",
        rating: 5,
        initials: "AK",
    },
    {
        quote: "Working with the team was a great experience. They delivered a responsive website with a professional design and smooth user experience.",
        name: "Priya Sharma",
        role: "Project Manager",
        rating: 5,
        initials: "PS",
    },
    {
        quote: "I really appreciated their attention to detail. They transformed our ideas into a well-structured digital experience.",
        name: "Rahul Verma",
        role: "Startup Founder",
        rating: 5,
        initials: "RV",
    },
    {
        quote: "The development process was smooth and organized. The team was responsive to feedback and focused on delivering quality work.",
        name: "Sneha Reddy",
        role: "Marketing Manager",
        rating: 5,
        initials: "SR",
    },
];

const bottomRow = [
    {
        quote: "Their technical knowledge and creative approach made the project much easier. The final result was professional and responsive.",
        name: "Vikram Patel",
        role: "Managing Director",
        rating: 5,
        initials: "VP",
    },
    {
        quote: "A great team to collaborate with. They understood the design vision and translated it into a smooth and engaging website.",
        name: "Ananya Rao",
        role: "Creative Director",
        rating: 5,
        initials: "AR",
    },
    {
        quote: "The website looks modern across different screen sizes. I liked their dedication, clear communication, and attention to detail.",
        name: "Karthik Nair",
        role: "Company Director",
        rating: 5,
        initials: "KN",
    },
    {
        quote: "From the initial discussion to the final delivery, the team maintained a professional approach and delivered a great experience.",
        name: "Meera Joseph",
        role: "Business Consultant",
        rating: 5,
        initials: "MJ",
    },
];

const reveal = (delay = 0) => ({
    initial: {
        opacity: 0,
        y: 40,
    },
    whileInView: {
        opacity: 1,
        y: 0,
    },
    viewport: {
        once: true,
        amount: 0.2,
    },
    transition: {
        duration: 0.7,
        delay,
        ease: "easeOut",
    },
});

function TestimonialCard({ item, index }) {
    return (
        <motion.article
            whileHover={{
                y: -9,
                scale: 1.015,
            }}
            whileTap={{
                scale: 0.97,
            }}
            transition={{
                type: "spring",
                stiffness: 300,
                damping: 22,
            }}
            className="
                group relative mr-3 flex shrink-0 flex-col
                justify-between overflow-hidden

                w-[220px]
                min-[320px]:w-[220px]
                min-[360px]:w-[235px]
                min-[390px]:w-[245px]
                min-[430px]:w-[255px]
                min-[480px]:w-[265px]
                min-[580px]:w-[280px]
                min-[768px]:w-[300px]
                min-[992px]:w-[280px]
                min-[1050px]:w-[275px]
                min-[1130px]:w-[285px]
                min-[1200px]:w-[300px]
                min-[1280px]:w-[315px]
                min-[1300px]:w-[325px]
                min-[1400px]:w-[350px]

                rounded-xl min-[580px]:rounded-2xl min-[768px]:rounded-3xl
                border border-white/10
                bg-[#151518] text-white

                p-3
                min-[390px]:p-3.5
                min-[480px]:p-4
                min-[768px]:p-5
                min-[1200px]:p-5

                transition-colors duration-500
                hover:border-[#EB5C29]/50
            "
        >
            {/* Background decoration */}
            <div className="
                pointer-events-none absolute -right-12 -top-12
                h-32 w-32 rounded-full
                bg-[#EB5C29]/0 blur-3xl
                transition-all duration-700
                group-hover:bg-[#EB5C29]/15
            " />

            <div className="relative z-10">

                {/* Stars */}
                <div
                    className="
                        mt-2 flex gap-1
                        min-[480px]:mt-3
                        min-[768px]:mt-4
                    "
                    role="img"
                    aria-label={`${item.rating} out of 5 stars`}
                >
                    {Array.from(
                        { length: item.rating },
                        (_, i) => (
                            <motion.span
                                key={i}
                                initial={{
                                    opacity: 0,
                                    scale: 0.4,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    scale: 1,
                                }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: i * 0.08,
                                    type: "spring",
                                    stiffness: 300,
                                }}
                            >
                                <Star
                                    size={14}
                                    className="
                                        fill-[#FACC15]
                                        text-[#FACC15]
                                        min-[480px]:size-4
                                    "
                                />
                            </motion.span>
                        )
                    )}
                </div>

                {/* Client Feedback */}
                <p className="
                    mt-3
                    text-[11px] leading-[1.65]
                    text-white/70

                    min-[360px]:text-[12px]
                    min-[390px]:text-[12px]
                    min-[430px]:text-[12px]
                    min-[480px]:mt-4 min-[480px]:text-[13px]
                    min-[580px]:text-[13px] min-[580px]:leading-6
                    min-[768px]:text-sm min-[768px]:leading-7
                    min-[992px]:text-[13px]
                    min-[1200px]:text-[13px]
                    min-[1300px]:text-sm
                ">
                    "{item.quote}"
                </p>
            </div>

            {/* Client Information */}
            <div className="
                relative z-10 mt-4 flex items-center gap-2
                border-t border-white/10 pt-3

                min-[390px]:gap-2.5
                min-[480px]:mt-5 min-[480px]:pt-4
                min-[768px]:mt-6
            ">

                {/* Avatar */}
                <motion.div
                    whileHover={{
                        rotate: 8,
                        scale: 1.1,
                    }}
                    className="
                        flex h-8 w-8 shrink-0 items-center
                        justify-center rounded-full

                        border border-[#EB5C29]/30
                        bg-gradient-to-br
                        from-[#FFB17C] to-[#EB5C29]

                        text-[10px] font-bold text-white

                        min-[390px]:h-9 min-[390px]:w-9
                        min-[480px]:h-10 min-[480px]:w-10
                        min-[768px]:h-11 min-[768px]:w-11
                    "
                >
                    {item.initials || <User size={18} />}
                </motion.div>

                {/* Name and Role */}
                <div className="min-w-0">
                    <h3 className="
                        truncate text-[11px]
                        font-semibold text-white

                        min-[360px]:text-xs
                        min-[390px]:text-xs
                        min-[480px]:text-[13px]
                        min-[580px]:text-sm
                    ">
                        {item.name}
                    </h3>

                    <p className="
                        mt-0.5 truncate
                        text-[9px] text-white/40

                        min-[390px]:text-[10px]
                        min-[480px]:text-[11px]
                        min-[580px]:text-xs
                    ">
                        {item.role}
                    </p>
                </div>

                {/* Verified */}
                <div className="ml-auto shrink-0">
                    <span className="
                        text-[9px] font-medium
                        text-[#EB5C29]

                        min-[390px]:text-[10px]
                        min-[480px]:text-[11px]
                        min-[580px]:text-xs
                    ">
                        Verified
                    </span>
                </div>
            </div>
        </motion.article>
    );
}

function MarqueeRow({ items, direction }) {
    return (
        <div className="
            clients-row overflow-hidden
            py-2
            min-[480px]:py-3
            min-[768px]:py-4
        ">
            <div
                className="clients-track flex w-max"
                style={{
                    animation: `${direction === "right"
                            ? "clientsRight"
                            : "clientsLeft"
                        } 55s linear infinite`,
                }}
            >
                {[0, 1].map((copy) => (
                    <div
                        key={copy}
                        className="flex"
                        aria-hidden={copy === 1}
                    >
                        {items.map((item, index) => (
                            <TestimonialCard
                                key={`${copy}-${item.name}`}
                                item={item}
                                index={index}
                            />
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
            <section
                id="clients"
                className="
                    relative isolate overflow-hidden
                    bg-[#0B0B0D] text-white

                    py-10
                    min-[360px]:py-12
                    min-[390px]:py-14
                    min-[480px]:py-16
                    min-[580px]:py-18
                    min-[768px]:py-20
                    min-[992px]:py-22
                    min-[1200px]:py-24
                "
            >

                {/* Marquee Animations */}
                <style>{`
                    @keyframes clientsLeft {
                        from {
                            transform: translateX(0);
                        }
                        to {
                            transform: translateX(-50%);
                        }
                    }

                    @keyframes clientsRight {
                        from {
                            transform: translateX(-50%);
                        }
                        to {
                            transform: translateX(0);
                        }
                    }

                    .clients-row:hover .clients-track {
                        animation-play-state: paused !important;
                    }

                    @media (prefers-reduced-motion: reduce) {
                        .clients-row {
                            overflow-x: auto;
                        }

                        .clients-track {
                            animation: none !important;
                        }
                    }
                `}</style>

                {/* Background Decoration */}
                <div className="
                    pointer-events-none absolute
                    left-1/2 top-10 -z-10
                    h-40 w-40 -translate-x-1/2
                    rounded-full bg-[#EB5C29]/10
                    blur-[80px]

                    min-[480px]:top-20
                    min-[768px]:h-72
                    min-[768px]:w-72
                    min-[768px]:blur-[120px]
                " />

                {/* Section Heading */}
                <div className="
                    mx-auto mb-7 flex max-w-5xl
                    flex-col items-center px-3 text-center

                    min-[390px]:px-4
                    min-[480px]:mb-9
                    min-[580px]:px-6
                    min-[768px]:mb-12
                    min-[1200px]:mb-14
                ">

                    <motion.div
                        {...reveal(0.1)}
                        className="flex items-center gap-3"
                    >
                        <span className="
                            h-px w-6 bg-[#EB5C29]
                            min-[480px]:w-10
                        " />

                        <span className="
                            text-[9px] font-semibold
                            tracking-[0.2em] text-[#EB5C29]

                            min-[390px]:text-[10px]
                            min-[480px]:text-xs
                            min-[480px]:tracking-[0.35em]
                        ">
                            OUR CLIENT
                        </span>

                        <span className="
                            h-px w-6 bg-[#EB5C29]
                            min-[480px]:w-10
                        " />
                    </motion.div>

                    <motion.h2
                        {...reveal(0.1)}
                        className="
                            mt-4 text-center font-semibold
                            leading-tight tracking-tight

                            text-[clamp(1.6rem,5vw,4.5rem)]

                            min-[480px]:mt-5
                            min-[768px]:text-[clamp(2.5rem,4vw,4.5rem)]
                        "
                    >
                        What Our Clients
                        <span className="text-white/40">
                            {" "}Say About Us
                        </span>
                    </motion.h2>

                    <motion.p
                        {...reveal(0.2)}
                        className="
                            mt-3 max-w-xl px-2
                            text-[11px] leading-5
                            text-white/50

                            min-[390px]:text-xs
                            min-[480px]:mt-4 min-[480px]:text-sm
                            min-[580px]:leading-6
                            min-[768px]:text-base
                            min-[768px]:leading-7
                        "
                    >
                        Real experiences, honest feedback, and
                        meaningful partnerships that inspire us
                        to build better digital solutions.
                    </motion.p>

                </div>

                {/* Testimonial Marquee */}
                <motion.div {...reveal(0.2)}>
                    <MarqueeRow
                        items={topRow}
                        direction="right"
                    />

                    <MarqueeRow
                        items={bottomRow}
                        direction="left"
                    />
                </motion.div>

            </section>
        </MotionConfig>
    );
}
