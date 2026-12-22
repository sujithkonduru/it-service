
import React, { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Check, Plus } from 'lucide-react';

const faqs = [
    {
        question: 'What services do you offer?',
        answer: 'Website development, mobile applications, embedded systems and IoT, networking and infrastructure, AI agents and automation, and custom solutions.',
    },
    {
        question: 'How does a project work?',
        answer: 'In four steps: we discover your goals, design the screens and architecture, build and test in stages with your feedback, then launch and support it.',
    },
    {
        question: 'What products have you built?',
        answer: 'Stackenzo EyeVision, plus software for hospital management, school management, human resources and billing.',
    },
    {
        question: 'Do you support us after launch?',
        answer: 'Yes. We deploy, help your team get started and keep the system maintained.',
    },
    {
        question: 'Where are you located?',
        answer: 'Nellore, Andhra Pradesh, India.',
    },
    {
        question: 'How do I get started?',
        answer: 'Tell us about your project through the contact form, and we will look for the right solution for your requirements.',
    },
];

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: {
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
    },
});

function FAQ() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        // <MotionConfig reducedMotion="user">
        //     <section
        //         className="
        //             relative isolate flex w-full
        //             flex-col items-center justify-center
        //             overflow-hidden bg-[#0B0B0D] text-white

        //             px-3 py-10

        //             min-[360px]:px-4
        //             min-[390px]:px-4
        //             min-[430px]:px-5
        //             min-[480px]:px-6
        //             min-[580px]:px-7
        //             min-[768px]:px-8
        //             min-[992px]:px-9
        //             min-[1050px]:px-10
        //             min-[1130px]:px-10
        //             min-[1200px]:px-12
        //             min-[1280px]:px-14
        //             min-[1400px]:px-[70px]

        //             min-[390px]:py-12
        //             min-[480px]:py-14
        //             min-[580px]:py-16
        //             min-[768px]:py-20
        //             min-[992px]:py-20
        //             min-[1200px]:py-24
        //         "
        //     >
        //         {/* Slow floating glows */}
        //         <motion.div
        //             aria-hidden="true"
        //             animate={{
        //                 x: [0, 60, 0],
        //                 y: [0, 40, 0],
        //             }}
        //             transition={{
        //                 duration: 12,
        //                 repeat: Infinity,
        //                 ease: 'easeInOut',
        //             }}
        //             className="
        //                 pointer-events-none absolute
        //                 -left-24 top-20 -z-10
        //                 h-40 w-40 rounded-full
        //                 bg-[#EB5C29]/15 blur-[80px]

        //                 min-[480px]:h-52 min-[480px]:w-52
        //                 min-[768px]:h-64 min-[768px]:w-64
        //                 min-[1200px]:h-72 min-[1200px]:w-72
        //                 min-[1200px]:blur-[100px]
        //             "
        //         />

        //         <motion.div
        //             aria-hidden="true"
        //             animate={{
        //                 x: [0, -50, 0],
        //                 y: [0, -60, 0],
        //             }}
        //             transition={{
        //                 duration: 15,
        //                 repeat: Infinity,
        //                 ease: 'easeInOut',
        //             }}
        //             className="
        //                 pointer-events-none absolute
        //                 -right-24 bottom-10 -z-10
        //                 h-44 w-44 rounded-full
        //                 bg-[#EB5C29]/10 blur-[80px]

        //                 min-[480px]:h-56 min-[480px]:w-56
        //                 min-[768px]:h-72 min-[768px]:w-72
        //                 min-[1200px]:h-80 min-[1200px]:w-80
        //                 min-[1200px]:blur-[110px]
        //             "
        //         />

        //         {/* Heading */}
        //         <div className="
        //             flex w-full flex-col
        //             items-center justify-center text-center
        //         ">
        //             {/* Section label */}
        //             <motion.div
        //                 {...reveal()}
        //                 className="flex items-center gap-2 min-[480px]:gap-3"
        //             >
        //                 <span className="
        //                     h-px w-6 bg-[#EB5C29]
        //                     min-[390px]:w-8
        //                     min-[480px]:w-10
        //                 " />

        //                 <span className="
        //                     text-[9px] font-semibold
        //                     tracking-[0.2em] text-[#EB5C29]

        //                     min-[390px]:text-[10px]
        //                     min-[480px]:text-xs
        //                     min-[480px]:tracking-[0.35em]
        //                 ">
        //                     OUR CAPABILITIES
        //                 </span>

        //                 <span className="
        //                     h-px w-6 bg-[#EB5C29]
        //                     min-[390px]:w-8
        //                     min-[480px]:w-10
        //                 " />
        //             </motion.div>

        //             <div className="
        //                 mt-5 flex w-full flex-col
        //                 items-center justify-center gap-3

        //                 min-[390px]:mt-6
        //                 min-[480px]:mt-7
        //                 min-[768px]:mt-8
        //                 min-[1200px]:gap-4
        //             ">
        //                 <motion.h2
        //                     {...reveal(0.1)}
        //                     className="
        //                         w-full text-center font-semibold
        //                         leading-tight tracking-tight text-white

        //                         text-[clamp(1.45rem,6vw,2rem)]

        //                         min-[360px]:text-[1.65rem]
        //                         min-[390px]:text-[1.8rem]
        //                         min-[430px]:text-[2rem]
        //                         min-[480px]:text-4xl
        //                         min-[580px]:text-[2.6rem]
        //                         min-[768px]:text-5xl
        //                         min-[992px]:text-5xl
        //                         min-[1050px]:text-5xl
        //                         min-[1130px]:text-5xl
        //                         min-[1200px]:text-6xl
        //                         min-[1280px]:text-6xl
        //                         min-[1400px]:text-6xl
        //                     "
        //                 >
        //                     Got Questions?{' '}
        //                     <span className="text-white/40">
        //                         We Have Answers
        //                     </span>
        //                 </motion.h2>

        //                 <motion.p
        //                     {...reveal(0.2)}
        //                     className="
        //                         mt-1 w-full max-w-[500px]
        //                         px-2 text-[11px] leading-5
        //                         text-center text-zinc-400

        //                         min-[360px]:text-xs
        //                         min-[390px]:text-[13px]
        //                         min-[430px]:text-[13px]
        //                         min-[480px]:text-sm
        //                         min-[580px]:text-sm
        //                         min-[768px]:mt-2
        //                         min-[768px]:text-base
        //                         min-[768px]:leading-7
        //                         min-[1200px]:max-w-xl
        //                     "
        //                 >
        //                     Everything you need to know about working with us,
        //                     from planning to launch.
        //                 </motion.p>
        //             </div>
        //         </div>

        //         {/* FAQ Accordion */}
        //         <div className="
        //             mt-7 w-full max-w-[1000px]
        //             space-y-2.5

        //             min-[390px]:mt-8
        //             min-[480px]:mt-10
        //             min-[580px]:space-y-3
        //             min-[768px]:mt-12
        //             min-[768px]:space-y-4
        //             min-[992px]:mt-14
        //             min-[1200px]:mt-[70px]
        //         ">
        //             {faqs.map((faq, index) => {
        //                 const open = activeIndex === index;

        //                 return (
        //                     <motion.div
        //                         key={faq.question}
        //                         initial={{
        //                             opacity: 0,
        //                             x: index % 2 ? 60 : -60,
        //                             scale: 0.95,
        //                         }}
        //                         whileInView={{
        //                             opacity: 1,
        //                             x: 0,
        //                             scale: 1,
        //                         }}
        //                         viewport={{
        //                             once: true,
        //                             amount: 0.3,
        //                         }}
        //                         transition={{
        //                             type: 'spring',
        //                             stiffness: 90,
        //                             damping: 16,
        //                             delay: index * 0.08,
        //                         }}
        //                     >
        //                         <motion.div
        //                             whileHover={{
        //                                 y: -4,
        //                                 scale: 1.01,
        //                             }}
        //                             transition={{
        //                                 type: 'spring',
        //                                 stiffness: 300,
        //                                 damping: 20,
        //                             }}
        //                             className={`
        //                                 relative isolate w-full
        //                                 overflow-hidden rounded-xl

        //                                 min-[480px]:rounded-2xl
        //                                 min-[768px]:rounded-[32px]

        //                                 border transition-[border-color,box-shadow]
        //                                 duration-500

        //                                 ${open
        //                                     ? 'border-[#EB5C29] shadow-lg shadow-[#EB5C29]/30'
        //                                     : 'border-white/10 bg-[#15100E] shadow-md hover:border-[#EB5C29]/60 hover:shadow-lg hover:shadow-[#EB5C29]/20'
        //                                 }
        //                             `}
        //                         >
        //                             {/* Orange active background */}
        //                             <div
        //                                 aria-hidden="true"
        //                                 className={`
        //                                     pointer-events-none absolute
        //                                     inset-0 -z-10

        //                                     bg-gradient-to-tr
        //                                     from-[#6B210D]
        //                                     via-[#B8431B]
        //                                     to-[#EB5C29]

        //                                     transition-opacity duration-500

        //                                     ${open
        //                                         ? 'opacity-100'
        //                                         : 'opacity-0'
        //                                     }
        //                                 `}
        //                             >
        //                                 <span className="
        //                                     absolute -right-10 -top-16
        //                                     h-32 w-32 rounded-full
        //                                     bg-white/15 blur-2xl

        //                                     min-[480px]:h-44
        //                                     min-[480px]:w-44
        //                                 " />

        //                                 <span className="
        //                                     absolute -bottom-20 left-1/4
        //                                     h-32 w-32 rounded-full
        //                                     bg-[#FFB17C]/30 blur-3xl

        //                                     min-[480px]:h-40
        //                                     min-[480px]:w-40
        //                                 " />
        //                             </div>

        //                             {/* Question */}
        //                             <h3>
        //                                 <motion.button
        //                                     whileTap={{ scale: 0.98 }}
        //                                     type="button"
        //                                     aria-expanded={open}
        //                                     onClick={() =>
        //                                         setActiveIndex(
        //                                             open ? null : index
        //                                         )
        //                                     }
        //                                     className="
        //                                         flex w-full cursor-pointer
        //                                         items-center justify-between
        //                                         gap-2 text-left font-medium
        //                                         text-white

        //                                         px-3 py-3.5
        //                                         text-[11px]

        //                                         min-[360px]:px-3.5
        //                                         min-[390px]:px-4
        //                                         min-[390px]:text-xs
        //                                         min-[430px]:text-[13px]
        //                                         min-[480px]:gap-3
        //                                         min-[480px]:px-5
        //                                         min-[480px]:py-5
        //                                         min-[480px]:text-sm
        //                                         min-[580px]:px-6
        //                                         min-[580px]:text-base
        //                                         min-[768px]:gap-4
        //                                         min-[768px]:px-8
        //                                         min-[768px]:py-6
        //                                         min-[768px]:text-lg
        //                                         min-[992px]:py-7
        //                                         min-[1200px]:py-7
        //                                     "
        //                                 >
        //                                     <span className="min-w-0">
        //                                         {faq.question}
        //                                     </span>

        //                                     {/* Plus animation */}
        //                                     <motion.span
        //                                         animate={{
        //                                             rotate: open ? 135 : 0,
        //                                             scale: open ? 1.1 : 1,
        //                                         }}
        //                                         transition={{
        //                                             type: 'spring',
        //                                             stiffness: 260,
        //                                             damping: 15,
        //                                         }}
        //                                         className={`
        //                                             flex shrink-0
        //                                             items-center justify-center
        //                                             rounded-full text-[#EB5C29]

        //                                             h-7 w-7
        //                                             min-[390px]:h-8
        //                                             min-[390px]:w-8
        //                                             min-[480px]:h-9
        //                                             min-[480px]:w-9
        //                                             min-[768px]:h-11
        //                                             min-[768px]:w-11

        //                                             ${open
        //                                                 ? 'bg-white'
        //                                                 : 'bg-[#EB5C29]/15'
        //                                             }
        //                                         `}
        //                                     >
        //                                         <Plus
        //                                             size={18}
        //                                             className="
        //                                                 min-[480px]:size-5
        //                                             "
        //                                         />
        //                                     </motion.span>
        //                                 </motion.button>
        //                             </h3>

        //                             {/* Answer */}
        //                             <AnimatePresence initial={false}>
        //                                 {open && (
        //                                     <motion.div
        //                                         initial={{
        //                                             height: 0,
        //                                             opacity: 0,
        //                                         }}
        //                                         animate={{
        //                                             height: 'auto',
        //                                             opacity: 1,
        //                                         }}
        //                                         exit={{
        //                                             height: 0,
        //                                             opacity: 0,
        //                                         }}
        //                                         transition={{
        //                                             duration: 0.35,
        //                                             ease: 'easeInOut',
        //                                         }}
        //                                         className="overflow-hidden"
        //                                     >
        //                                         <motion.p
        //                                             initial={{ y: -12 }}
        //                                             animate={{ y: 0 }}
        //                                             exit={{ y: -12 }}
        //                                             className="
        //                                                 px-3 pb-4
        //                                                 text-[11px]
        //                                                 leading-relaxed
        //                                                 text-white/90

        //                                                 min-[360px]:px-3.5
        //                                                 min-[390px]:px-4
        //                                                 min-[390px]:text-xs
        //                                                 min-[430px]:text-[13px]
        //                                                 min-[480px]:px-5
        //                                                 min-[480px]:pb-5
        //                                                 min-[480px]:text-sm
        //                                                 min-[580px]:px-6
        //                                                 min-[768px]:px-8
        //                                                 min-[768px]:pb-7
        //                                                 min-[768px]:text-[0.95rem]
        //                                             "
        //                                         >
        //                                             {faq.answer}
        //                                         </motion.p>
        //                                     </motion.div>
        //                                 )}
        //                             </AnimatePresence>
        //                         </motion.div>
        //                     </motion.div>
        //                 );
        //             })}
        //         </div>
        //     </section>
        // </MotionConfig>

        <MotionConfig reducedMotion="user">
            <section
                className="
      relative isolate flex w-full flex-col items-center justify-center
      overflow-hidden bg-[#0B0B0D] text-white

      px-3 py-9
      min-[360px]:px-4 min-[360px]:py-10
      min-[390px]:px-4 min-[390px]:py-11
      min-[430px]:px-5 min-[430px]:py-12
      min-[480px]:px-6 min-[480px]:py-13
      min-[580px]:px-7 min-[580px]:py-14
      min-[768px]:px-8 min-[768px]:py-16
      min-[992px]:px-9 min-[992px]:py-17
      min-[1050px]:px-10
      min-[1130px]:px-10
      min-[1200px]:px-11 min-[1200px]:py-20
      min-[1280px]:px-12
      min-[1400px]:px-[70px] min-[1400px]:py-24
    "
            >
                {/* Floating glows */}
                <motion.div
                    aria-hidden="true"
                    animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="
        pointer-events-none absolute -left-24 top-20 -z-10
        h-36 w-36 rounded-full bg-[#EB5C29]/15 blur-[70px]
        min-[390px]:h-40 min-[390px]:w-40
        min-[480px]:h-52 min-[480px]:w-52 min-[480px]:blur-[80px]
        min-[768px]:h-64 min-[768px]:w-64
        min-[1200px]:h-72 min-[1200px]:w-72 min-[1200px]:blur-[100px]
      "
                />

                <motion.div
                    aria-hidden="true"
                    animate={{ x: [0, -50, 0], y: [0, -60, 0] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    className="
        pointer-events-none absolute -right-24 bottom-10 -z-10
        h-40 w-40 rounded-full bg-[#EB5C29]/10 blur-[70px]
        min-[390px]:h-44 min-[390px]:w-44
        min-[480px]:h-56 min-[480px]:w-56 min-[480px]:blur-[80px]
        min-[768px]:h-72 min-[768px]:w-72
        min-[1200px]:h-80 min-[1200px]:w-80 min-[1200px]:blur-[110px]
      "
                />

                {/* Heading */}
                <div className="flex w-full flex-col items-center justify-center text-center">

                    <motion.div
                        {...reveal()}
                        className="flex items-center gap-2 min-[480px]:gap-3"
                    >
                        <span className="
          h-px w-6 bg-[#EB5C29]
          min-[390px]:w-8
          min-[480px]:w-10
        " />

                        <span className="
          text-[8px] font-semibold tracking-[0.18em] text-[#EB5C29]
          min-[360px]:text-[9px]
          min-[390px]:text-[10px]
          min-[430px]:text-[10px]
          min-[480px]:text-[11px]
          min-[580px]:text-xs min-[580px]:tracking-[0.3em]
          min-[768px]:tracking-[0.35em]
          min-[992px]:text-[11px]
          min-[1050px]:text-[11px]
          min-[1130px]:text-xs
          min-[1200px]:text-[11px]
          min-[1280px]:text-xs
          min-[1400px]:text-xs
        ">
                            OUR CAPABILITIES
                        </span>

                        <span className="
          h-px w-6 bg-[#EB5C29]
          min-[390px]:w-8
          min-[480px]:w-10
        " />
                    </motion.div>

                    <div className="
        mt-4 flex w-full flex-col items-center justify-center gap-2
        min-[390px]:mt-5
        min-[480px]:mt-6
        min-[768px]:mt-7
        min-[1200px]:gap-4
      ">
                        <motion.h2
                            {...reveal(0.1)}
                            className="
            w-full text-center font-semibold leading-tight tracking-tight text-white

            text-[clamp(1.35rem,5.5vw,1.55rem)]
            min-[360px]:text-[1.5rem]
            min-[390px]:text-[1.6rem]
            min-[430px]:text-[1.75rem]
            min-[480px]:text-[1.9rem]
            min-[580px]:text-[2.15rem]
            min-[768px]:text-[2.5rem]
            min-[992px]:text-[2.4rem]
            min-[1050px]:text-[2.35rem]
            min-[1130px]:text-[2.3rem]
            min-[1200px]:text-[2.5rem]
            min-[1280px]:text-[2.4rem]
            min-[1400px]:text-[3rem]
          "
                        >
                            Got Questions?{" "}
                            <span className="text-white/40">We Have Answers</span>
                        </motion.h2>

                        <motion.p
                            {...reveal(0.2)}
                            className="
            mt-1 w-full max-w-[500px] px-2 text-center
            text-[10px] leading-[1.6] text-zinc-400

            min-[360px]:text-[11px]
            min-[390px]:text-xs
            min-[430px]:text-[12px]
            min-[480px]:text-[13px]
            min-[580px]:text-sm
            min-[768px]:mt-2 min-[768px]:text-[14px] min-[768px]:leading-6
            min-[992px]:text-[13px]
            min-[1050px]:text-[13px]
            min-[1130px]:text-[14px]
            min-[1200px]:text-[13px]
            min-[1280px]:text-[14px]
            min-[1400px]:text-base min-[1400px]:leading-7
          "
                        >
                            Everything you need to know about working with us,
                            from planning to launch.
                        </motion.p>
                    </div>
                </div>

                {/* FAQ Accordion */}
                <div className="
      mt-6 w-full max-w-[1000px] space-y-2

      min-[390px]:mt-7
      min-[430px]:mt-8
      min-[480px]:mt-9
      min-[580px]:mt-10 min-[580px]:space-y-3
      min-[768px]:mt-11 min-[768px]:space-y-3
      min-[992px]:mt-12
      min-[1050px]:mt-12
      min-[1130px]:mt-13
      min-[1200px]:mt-14
      min-[1280px]:mt-14
      min-[1400px]:mt-[70px] min-[1400px]:space-y-4
    ">
                    {faqs.map((faq, index) => {
                        const open = activeIndex === index;

                        return (
                            <motion.div
                                key={faq.question}
                                initial={{
                                    opacity: 0,
                                    x: index % 2 ? 60 : -60,
                                    scale: 0.95,
                                }}
                                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{
                                    type: "spring",
                                    stiffness: 90,
                                    damping: 16,
                                    delay: index * 0.08,
                                }}
                            >
                                <motion.div
                                    whileHover={{ y: -4, scale: 1.01 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                    className={`
                relative isolate w-full overflow-hidden rounded-lg
                border transition-[border-color,box-shadow] duration-500

                min-[390px]:rounded-xl
                min-[480px]:rounded-2xl
                min-[768px]:rounded-[26px]
                min-[1200px]:rounded-[28px]
                min-[1400px]:rounded-[32px]

                ${open
                                            ? "border-[#EB5C29] shadow-lg shadow-[#EB5C29]/30"
                                            : "border-white/10 bg-[#15100E] shadow-md hover:border-[#EB5C29]/60 hover:shadow-lg hover:shadow-[#EB5C29]/20"
                                        }
              `}
                                >
                                    {/* Active background */}
                                    <div
                                        aria-hidden="true"
                                        className={`
                  pointer-events-none absolute inset-0 -z-10
                  bg-gradient-to-tr from-[#6B210D] via-[#B8431B] to-[#EB5C29]
                  transition-opacity duration-500
                  ${open ? "opacity-100" : "opacity-0"}
                `}
                                    >
                                        <span className="
                  absolute -right-10 -top-16 h-28 w-28 rounded-full
                  bg-white/15 blur-2xl
                  min-[480px]:h-36 min-[480px]:w-36
                  min-[768px]:h-44 min-[768px]:w-44
                " />

                                        <span className="
                  absolute -bottom-20 left-1/4 h-28 w-28 rounded-full
                  bg-[#FFB17C]/30 blur-3xl
                  min-[480px]:h-36 min-[480px]:w-36
                  min-[768px]:h-40 min-[768px]:w-40
                " />
                                    </div>

                                    {/* Question */}
                                    <h3>
                                        <motion.button
                                            whileTap={{ scale: 0.98 }}
                                            type="button"
                                            aria-expanded={open}
                                            onClick={() => setActiveIndex(open ? null : index)}
                                            className="
                    flex w-full cursor-pointer items-center justify-between
                    gap-2 text-left font-medium text-white

                    px-3 py-3
                    text-[10px]

                    min-[360px]:px-3.5 min-[360px]:text-[11px]
                    min-[390px]:px-4 min-[390px]:py-3.5 min-[390px]:text-xs
                    min-[430px]:text-[13px]
                    min-[480px]:gap-3 min-[480px]:px-5 min-[480px]:py-4 min-[480px]:text-[13px]
                    min-[580px]:px-6 min-[580px]:py-5 min-[580px]:text-sm
                    min-[768px]:gap-4 min-[768px]:px-7 min-[768px]:py-5 min-[768px]:text-base
                    min-[992px]:py-5
                    min-[1050px]:text-[15px]
                    min-[1130px]:text-[15px]
                    min-[1200px]:py-6 min-[1200px]:text-[15px]
                    min-[1280px]:text-base
                    min-[1400px]:px-8 min-[1400px]:py-6 min-[1400px]:text-lg
                  "
                                        >
                                            <span className="min-w-0">{faq.question}</span>

                                            {/* Plus animation */}
                                            <motion.span
                                                animate={{
                                                    rotate: open ? 135 : 0,
                                                    scale: open ? 1.1 : 1,
                                                }}
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 260,
                                                    damping: 15,
                                                }}
                                                className={`
                      flex shrink-0 items-center justify-center rounded-full text-[#EB5C29]

                      h-6 w-6
                      min-[390px]:h-7 min-[390px]:w-7
                      min-[480px]:h-8 min-[480px]:w-8
                      min-[768px]:h-9 min-[768px]:w-9
                      min-[1200px]:h-10 min-[1200px]:w-10
                      min-[1400px]:h-11 min-[1400px]:w-11

                      ${open ? "bg-white" : "bg-[#EB5C29]/15"}
                    `}
                                            >
                                                <Plus className="
                      h-3.5 w-3.5
                      min-[480px]:h-4 min-[480px]:w-4
                      min-[768px]:h-[18px] min-[768px]:w-[18px]
                      min-[1400px]:h-5 min-[1400px]:w-5
                    " />
                                            </motion.span>
                                        </motion.button>
                                    </h3>

                                    {/* Answer */}
                                    <AnimatePresence initial={false}>
                                        {open && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.35, ease: "easeInOut" }}
                                                className="overflow-hidden"
                                            >
                                                <motion.p
                                                    initial={{ y: -12 }}
                                                    animate={{ y: 0 }}
                                                    exit={{ y: -12 }}
                                                    className="
                        px-3 pb-3 text-[10px] leading-relaxed text-white/90

                        min-[360px]:px-3.5 min-[360px]:text-[11px]
                        min-[390px]:px-4 min-[390px]:text-xs
                        min-[430px]:text-[12px]
                        min-[480px]:px-5 min-[480px]:pb-4 min-[480px]:text-[13px]
                        min-[580px]:px-6 min-[580px]:text-sm
                        min-[768px]:px-7 min-[768px]:pb-6 min-[768px]:text-[14px]
                        min-[992px]:text-[13px]
                        min-[1050px]:text-[13px]
                        min-[1130px]:text-[14px]
                        min-[1200px]:text-[13px]
                        min-[1280px]:text-[14px]
                        min-[1400px]:px-8 min-[1400px]:pb-7 min-[1400px]:text-[15px]
                      "
                                                >
                                                    {faq.answer}
                                                </motion.p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            </motion.div>
                        );
                    })}
                </div>
            </section>
        </MotionConfig>
    );
}

export default FAQ;
