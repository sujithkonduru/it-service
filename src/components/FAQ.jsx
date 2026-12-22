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
            <section className='relative isolate w-full overflow-hidden bg-[#0B0B0D] py-14 sm:py-20 px-4 sm:px-8 lg:px-[70px] flex justify-center items-center flex-col'>
                {/* slow floating glows */}
                <motion.div aria-hidden="true" animate={{ x: [0, 60, 0], y: [0, 40, 0] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} className="pointer-events-none absolute -left-24 top-20 -z-10 h-72 w-72 rounded-full bg-[#EB5C29]/15 blur-[100px]" />
                <motion.div aria-hidden="true" animate={{ x: [0, -50, 0], y: [0, -60, 0] }} transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }} className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-80 w-80 rounded-full bg-[#EB5C29]/10 blur-[110px]" />

                <div className='flex flex-col justify-center items-center'>
                    {/* <motion.div {...reveal()} className='flex justify-center items-center gap-2 py-2 pl-3 pr-3 border border-[#EB5C29]/40 bg-[#EB5C29]/10 text-white rounded-full text-[0.9rem] font-medium'>
                        <div className='w-[35px] h-[35px] bg-gradient-to-r from-[#EB5C29] to-[#FFB17C] rounded-full flex justify-center items-center'>
                            <Check className="w-4 h-4 text-white" strokeWidth={3} />
                        </div>
                        <span className='font-semibold'>FAQ<span className='text-[#EB5C29]'>s</span></span>
                    </motion.div> */}

                    <div className='text-base mt-8 flex flex-col justify-center items-center gap-4'>
                        <motion.h2 {...reveal(0.1)} className='text-3xl sm:text-5xl xl:text-6xl text-center font-semibold text-white'>Got Questions? <span className='text-white/40'>We Have Answers</span></motion.h2>
                        <motion.p {...reveal(0.2)} className='text-[1rem] text-zinc-400 mt-2 max-w-[500px] text-center'>Everything you need to know about working with us, from planning to launch.</motion.p>
                    </div>
                </div>

                <div className="mt-10 w-full max-w-[1000px] space-y-3 sm:mt-[70px] sm:space-y-4">
                    {faqs.map((faq, index) => {
                        const open = activeIndex === index;

                        return (
                            <motion.div
                                key={faq.question}
                                initial={{ opacity: 0, x: index % 2 ? 60 : -60, scale: 0.95 }}
                                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                                viewport={{ once: true, amount: 0.3 }}
                                transition={{ type: 'spring', stiffness: 90, damping: 16, delay: index * 0.08 }}
                            >
                                <motion.div
                                    whileHover={{ y: -4, scale: 1.01 }}
                                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                                    className={`relative isolate w-full overflow-hidden rounded-2xl border transition-[border-color,box-shadow] duration-500 sm:rounded-[32px] ${open ? 'border-[#EB5C29] shadow-xl shadow-[#EB5C29]/30' : 'border-white/10 bg-[#15100E] shadow-md hover:border-[#EB5C29]/60 hover:shadow-lg hover:shadow-[#EB5C29]/20'}`}
                                >
                                    {/* combined orange background, fades in when active */}
                                    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-tr from-[#6B210D] via-[#B8431B] to-[#EB5C29] transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-0'}`}>
                                        <span className="absolute -right-10 -top-16 h-44 w-44 rounded-full bg-white/15 blur-2xl" />
                                        <span className="absolute -bottom-20 left-1/4 h-40 w-40 rounded-full bg-[#FFB17C]/30 blur-3xl" />
                                    </div>

                                    <h3>
                                        <motion.button
                                            whileTap={{ scale: 0.98 }}
                                            type="button"
                                            aria-expanded={open}
                                            onClick={() => setActiveIndex(open ? null : index)}
                                            className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left text-sm font-medium text-white sm:gap-4 sm:px-8 sm:py-7 sm:text-lg`}
                                        >
                                            {faq.question}

                                            {/* plus spins into a cross when open */}
                                            <motion.span
                                                animate={{ rotate: open ? 135 : 0, scale: open ? 1.1 : 1 }}
                                                transition={{ type: 'spring', stiffness: 260, damping: 15 }}
                                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#EB5C29] sm:h-11 sm:w-11 ${open ? 'bg-white' : 'bg-[#EB5C29]/15'}`}
                                            >
                                                <Plus size={20} />
                                            </motion.span>
                                        </motion.button>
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
                                                <motion.p
                                                    initial={{ y: -12 }}
                                                    animate={{ y: 0 }}
                                                    exit={{ y: -12 }}
                                                    className='px-4 pb-5 text-sm leading-relaxed text-white/90 sm:px-8 sm:pb-7 sm:text-[0.95rem]'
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