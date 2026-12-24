import React, { useState } from 'react'
import { MotionConfig, motion, AnimatePresence } from 'motion/react';
import { Check, Plus } from 'lucide-react'
function FAQS() {
    const [activeIndex, setActiveIndex] = useState(0)
    const reveal = (delay = 0) => ({
        initial: { opacity: 0, y: 50 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }
    })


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
    return (
        <>
            <MotionConfig reducedMotion="user">
                <section className='w-full py-16 lg:py-20 px-4 sm:px-8 lg:px-[90px] flex justify-center items-center flex-col'>
                    <div className="flex justify-center items-center flex-col">
                        <motion.div {...reveal()} className='flex items-center gap-2 py-2 pr-3 pl-2 bg-[#E8F0FC] rounded-full text-[0.9rem] font-semibold'>
                            <div className='w-[35px] h-[35px] bg-gradient-to-r from-[#2B53B4] to-[#55B1FC] rounded-full flex justify-center items-center'>
                                <Check className='w-4 h-4 text-white' strokeWidth={3} />
                            </div>
                            <span>FAQ<span className='text-[#2B53B4]'>S</span></span>
                        </motion.div>

                        <motion.h1 {...reveal(0.1)} className='mt-8 text-3xl sm:text-5xl xl:text-6xl text-center font-semibold'>
                            Got Questions?{" "} <span className='text-[#2B53B4] animate-pulse motion-reduce:animate-none'>We Have Answers</span>
                        </motion.h1>
                        <motion.p {...reveal(0.2)} className='mt-6 max-w-[500px] text-center text-[#6B6B6B]'>
                            Everything you need to know about working with us,
                            from planning to launch.
                        </motion.p>
                    </div>



                    <div className="mt-10 sm:mt-14 flex w-full max-w-[1000px] flex-col gap-4">
                        {faqs.map((faq, index) => {
                            const open = activeIndex === index;
                            return (
                                <motion.div
                                    key={faq.question}
                                    {...reveal(index * 0.08)}
                                    className={`overflow-hidden rounded-2xl border shadow-md transition-colors duration-300 ${open ? "border-transparent bg-origin-border bg-gradient-to-r from-[#2B53B4] to-[#55B1FC] text-white" : "border-[#E8F0FC] bg-white hover:border-[#55B1FC]"}`}
                                >
                                    <h3>
                                        <button
                                            type="button"
                                            id={`faq-question-${index}`}
                                            aria-expanded={open}
                                            aria-controls={`faq-answer-${index}`}
                                            onClick={() => setActiveIndex(open ? null : index)}
                                            className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-5 text-left sm:gap-4 sm:py-6 text-[1rem] font-medium sm:px-8 sm:text-[1.1rem]"
                                        >
                                            {faq.question}
                                            <motion.span
                                                animate={{ rotate: open ? 45 : 0 }}
                                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${open ? "bg-white text-[#2B53B4]" : "bg-gradient-to-br from-[#55B1FC] to-[#2B53B4] text-white"}`}
                                            >
                                                <Plus size={20} />
                                            </motion.span>
                                        </button>
                                    </h3>

                                    <AnimatePresence initial={false}>
                                        {open && (
                                            <motion.div
                                                id={`faq-answer-${index}`}
                                                role="region"
                                                aria-labelledby={`faq-question-${index}`}
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.35, ease: "easeInOut" }}
                                            >
                                                <p className="px-4 pb-5 text-sm leading-relaxed sm:pb-6 sm:text-base text-white sm:px-8">{faq.answer}</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>
                </section>
            </MotionConfig>
        </>
    );
}

export default FAQS;