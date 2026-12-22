import React from 'react'
import { MotionConfig, motion } from 'motion/react';
import { Code, PenTool, Rocket, Search } from 'lucide-react';

const steps = [
    {
        icon: Search,
        title: 'Discover',
        text: 'We discuss your goals, users and constraints, then agree on the scope.',
    },
    {
        icon: PenTool,
        title: 'Design',
        text: 'We plan the screens and architecture for your review before development.',
    },
    {
        icon: Code,
        title: 'Build and test',
        text: 'We develop in stages and test each one with your feedback.',
    },
    {
        icon: Rocket,
        title: 'Launch and support',
        text: 'We deploy, help your team get started and keep the system maintained.',
    },
];

// runs when the element comes on screen (on refresh or on scroll)
const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

function OurWork() {
    return (
        <MotionConfig reducedMotion="user">
            <section className='bg-[#0B0B0D] py-[80px] px-6 md:px-12 lg:px-[70px]'>
                <div className='flex flex-col justify-center items-center'>
                    {/* <motion.div {...reveal()} className='flex justify-center items-center gap-2 py-2 pl-3 pr-3 border border-[#EB5C29]/40 bg-[#EB5C29]/10 text-white rounded-full text-[0.9rem] font-medium'>
                        <div className='w-[35px] h-[35px] bg-gradient-to-r from-[#EB5C29] to-[#FFB17C] rounded-full
                        flex justify-center items-center'>
                            <Check className="w-4 h-4 text-white font-semibold" strokeWidth={3} />
                        </div>
                        <span className='font-semibold'>How we <span className='text-[#EB5C29]'> work</span></span>
                    </motion.div> */}

                    <div className='text-base mt-8 flex flex-col justify-center items-center gap-4'>
                        <motion.h1 {...reveal(0.1)} className='text-4xl sm:text-5xl xl:text-7xl text-center font-semibold text-white'>From Vision to <span className='text-white/40'>Reality</span></motion.h1>
                        <motion.p {...reveal(0.2)} className='text-[1rem] text-zinc-400 mt-2 max-w-[500px] text-center'>Transforming your ideas into reliable digital solutions through a clear, collaborative process from planning to launch.</motion.p>
                    </div>
                </div>

                {/* four step cards */}
                <div className='mt-13 mx-auto max-w-[1400px] grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
                    {steps.map(({ icon: Icon, title, text }, i) => (
                        <motion.div key={title} {...reveal(i * 0.15)} className='h-full'>
                            <motion.div
                                whileHover={{ y: -12, scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                                className='group relative isolate h-full overflow-hidden rounded-3xl border border-white/10 bg-[#15100E] p-7 transition-all duration-500 hover:border-[#EB5C29] hover:shadow-2xl hover:shadow-[#EB5C29]/30'
                            >
                                {/* orange fill rises from the bottom */}
                                <span className='absolute inset-0 -z-10 translate-y-full bg-gradient-to-br from-[#EB5C29] to-[#6B210D] transition-transform duration-500 ease-out group-hover:translate-y-0' />

                                {/* <span className='absolute right-5 top-4 text-5xl font-bold text-white/10 transition-all duration-500 group-hover:scale-125 group-hover:text-white/25'>
                                    0{i + 1}
                                </span> */}

                                <div className='w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFB17C] to-[#EB5C29] flex justify-center items-center text-white transition-all duration-500 group-hover:rotate-[360deg] group-hover:from-white group-hover:to-white group-hover:text-[#EB5C29]'>
                                    <Icon className='w-6 h-6' />
                                </div>

                                <h3 className='mt-6 text-xl font-semibold text-white'>{title}</h3>
                                <p className='mt-3 leading-relaxed text-zinc-400 transition-colors duration-500 group-hover:text-white/90'>{text}</p>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </MotionConfig>
    );
}

export default OurWork;