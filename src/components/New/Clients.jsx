import React from "react";
import { MotionConfig, motion } from "motion/react";
import { Check, Quote, Star } from "lucide-react";

// SAMPLE content to preview the layout. Replace with real client feedback,
// then set sample: false on that entry to remove its "Sample" tag.
const testimonials = [
    ["Ravi Kumar", "Website", "what the client needed from the website, how the project went and what changed after launch."],
    ["Priya Sharma", "Mobile App", "what the app had to do, how testing went and how people use it now."],
    ["Arjun Reddy", "AI Solution", "which task was automated, how it was set up and how much time it saves."],
    ["Sneha Rao", "IoT", "which devices were connected, what they measure and how the data helps."],
    ["Kiran Patel", "Website", "how the old site held the business back and what the new one does better."],
    ["Divya Nair", "Mobile App", "how the first idea became an app and what support followed the launch."],
    ["Vikram Singh", "AI Solution", "the problem to solve, the approach taken and the result so far."],
    ["Meera Iyer", "IoT", "where the system was installed, how setup went and what it improved."],
].map(([name, service, about]) => ({
    name,
    service,
    role: "Job title, Company",
    rating: 5,
    text: `Client experience: ${about}`,
    sample: true,
}));

const css = `
@keyframes cl-left  { from { transform: translateX(0) }    to { transform: translateX(-50%) } }
@keyframes cl-right { from { transform: translateX(-50%) } to { transform: translateX(0) } }
.cl-row:hover .cl-track, .cl-row:focus-within .cl-track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
    .cl-track { animation: none !important; }
    .cl-row { overflow-x: auto; }
    .cl-copy { display: none; }
}
`;

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.39, 1] },
});

function Card({ name, role, service, rating, text, sample }) {
    return (
        <motion.article
            whileHover={{ y: -10, rotate: -1, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="group relative flex w-[270px] shrink-0 flex-col overflow-hidden rounded-[28px] rounded-tr-md bg-white p-6 text-[#0B1224] shadow-xl shadow-blue-950/20 sm:w-[360px] sm:p-7"
        >
            {/* corner shape that grows on hover */}
            <span className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#E8F0FC] transition-transform duration-500 group-hover:scale-[1.6]" />
            <Quote className="absolute right-5 top-5 h-8 w-8 fill-[#2B53B4] text-[#2B53B4] transition-transform duration-500 group-hover:rotate-12" />

            <div className="relative flex items-center gap-2">
                <span className="rounded-full bg-gradient-to-r from-[#2B53B4] to-[#55B1FC] px-3 py-1 text-xs font-semibold text-white">
                    {service}
                </span>
                {/* {sample && (
                    <span className="rounded-full border border-dashed border-[#C2410C] px-2.5 py-0.5 text-xs font-semibold text-[#C2410C]">
                        Sample
                    </span>
                )} */}
            </div>

            <p className="relative mt-5 flex-1 text-sm leading-relaxed text-black/80 sm:text-base">{text}</p>

            <div className="relative mt-6 flex items-center gap-3 border-t border-dashed border-[#DCE6F7] pt-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#55B1FC] to-[#2B53B4] font-semibold text-white">
                    {name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                </span>
                <div className="min-w-0">
                    <h3 className="truncate font-semibold">{name}</h3>
                    <p className="truncate text-xs text-[#6B6B6B]">{role}</p>
                    <div role="img" aria-label={`${rating} out of 5 stars`} className="mt-1 flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                            <Star key={s} size={13} className={s <= rating ? "fill-[#FFB400] text-[#FFB400]" : "text-[#D5DCEA]"} />
                        ))}
                    </div>
                </div>
            </div>
        </motion.article>
    );
}

// the list is drawn twice so the loop never shows a gap
function Row({ items, direction }) {
    const list = [...items, ...items];
    return (
        <div className="cl-row overflow-hidden py-3">
            <div className="cl-track flex w-max" style={{ animation: `cl-${direction} 50s linear infinite` }}>
                {[false, true].map((copy) => (
                    <div key={String(copy)} aria-hidden={copy} className={`flex gap-4 pr-4 sm:gap-6 sm:pr-6 ${copy ? "cl-copy" : ""}`}>
                        {list.map((t, i) => (
                            <div key={i} aria-hidden={i >= items.length} className={`flex ${i >= items.length ? "cl-copy" : ""}`}>
                                <Card {...t} />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

function Clients() {
    return (
        <MotionConfig reducedMotion="user">
            <style>{css}</style>
            <section id="clients" className="relative w-full overflow-hidden bg-gradient-to-tr from-[#2B53B4] via-[#2B53B4] to-[#48a2f8] py-14 sm:py-[80px]">
                <div className="flex flex-col items-center px-4 sm:px-8 lg:px-[70px]">
                    <motion.div {...reveal()} className="flex items-center gap-2 rounded-full bg-[#E8F0FC] py-2 pl-2 pr-3 text-[0.9rem] font-semibold">
                        <div className="flex h-[35px] w-[35px] items-center justify-center rounded-full bg-gradient-to-r from-[#2B53B4] to-[#55B1FC]">
                            <Check className="h-4 w-4 text-white" strokeWidth={3} />
                        </div>
                        <span>Client <span className="text-[#2B53B4]">Testimonials</span></span>
                    </motion.div>

                    <motion.h2 {...reveal(0.1)} className="mt-8 text-balance text-center text-3xl font-semibold text-white sm:text-5xl xl:text-6xl">
                        What Our Clients <span className="animate-pulse text-white/80 motion-reduce:animate-none">Say About Us</span>
                    </motion.h2>

                    <motion.p {...reveal(0.2)} className="mt-6 max-w-[500px] text-center text-white/80">
                        Feedback from the people and organisations we engineer
                        websites, applications and intelligent systems for.
                    </motion.p>
                </div>

                <motion.div {...reveal(0.3)} viewport={{ once: true, amount: 0.1 }} className="mt-10 flex flex-col gap-2 sm:mt-14">
                    <Row items={testimonials.slice(0, 4)} direction="right" />
                    <Row items={testimonials.slice(4)} direction="left" />
                </motion.div>
            </section>
        </MotionConfig>
    );
}

export default Clients;