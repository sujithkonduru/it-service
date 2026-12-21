import React, { useState } from 'react'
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

// fade up when it comes on screen (on refresh or on scroll)
const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

function FAQ() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <MotionConfig reducedMotion="user">
            <section className='w-full bg-white py-[80px] px-5 sm:px-[70px] flex justify-center items-center flex-col'>
                <div className='flex flex-col justify-center items-center'>
                    <motion.div {...reveal()} className='flex justify-center items-center gap-2 py-2 pl-3 pr-3 bg-[#E8F0FC] rounded-full text-[0.9rem] font-medium'>
                        <div className='w-[35px] h-[35px] bg-gradient-to-r from-[#2B53B4] to-[#55B1FC] rounded-full flex justify-center items-center'>
                            <Check className="w-4 h-4 text-white" strokeWidth={3} />
                        </div>
                        <span className='font-semibold'>FAQ<span className='text-[#2B53B4]'>s</span></span>
                    </motion.div>

                    <div className='text-base mt-8 flex flex-col justify-center items-center gap-4'>
                        <motion.h2 {...reveal(0.1)} className='text-4xl sm:text-5xl xl:text-6xl text-center font-semibold'>Got Questions? <span className='text-[#2B53B4]'>We Have Answers</span></motion.h2>
                        <motion.p {...reveal(0.2)} className='text-[1rem] text-[#9A9A9A] mt-2 max-w-[500px] text-center'>Everything you need to know about working with us, from planning to launch.</motion.p>
                    </div>
                </div>

                <div className="mt-[70px] w-full max-w-[1000px] space-y-4">
                    {faqs.map((faq, index) => {
                        const open = activeIndex === index;

                        return (
                            <motion.div key={faq.question} {...reveal(index * 0.08)}>
                                <div className={`relative isolate w-full overflow-hidden rounded-[32px] border transition-all duration-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#2B53B4]/20 ${open ? 'border-transparent shadow-xl shadow-[#2B53B4]/30' : 'border-[#E8F0FC] bg-white shadow-md'}`}>
                                    {/* combined blue background, fades in when active */}
                                    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-tr from-[#2B53B4] via-[#2B53B4] to-[#55B1FC] transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-0'}`}>
                                        <span className="absolute -right-10 -top-16 h-44 w-44 rounded-full bg-white/15 blur-2xl" />
                                        <span className="absolute -bottom-20 left-1/4 h-40 w-40 rounded-full bg-[#55B1FC]/40 blur-3xl" />
                                    </div>

                                    <h3>
                                        <button
                                            type="button"
                                            aria-expanded={open}
                                            onClick={() => setActiveIndex(open ? null : index)}
                                            className={`flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-6 text-left text-base font-medium transition-colors duration-500 sm:px-8 sm:py-7 sm:text-lg ${open ? 'text-white' : 'text-gray-900'}`}
                                        >
                                            {faq.question}

                                            {/* plus turns into a cross when open */}
                                            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${open ? 'rotate-45 bg-white text-[#2B53B4]' : 'bg-[#E8F0FC] text-[#2B53B4]'}`}>
                                                <Plus size={20} />
                                            </span>
                                        </button>
                                    </h3>

                                    <AnimatePresence initial={false}>
                                        {open && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.35, ease: 'easeInOut' }}
                                                className="overflow-hidden"
                                            >
                                                <p className='px-6 pb-7 text-[0.95rem] leading-relaxed text-white/90 sm:px-8'>{faq.answer}</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </section>
        </MotionConfig>
    );
}

export default FAQ;