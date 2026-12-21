import React from 'react'
import { MotionConfig, motion } from 'motion/react';
import { Check } from 'lucide-react';

function FAQ() {

    const reveal = (delay = 0) => ({
        initial: { opacity: 0, y: 50 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
    });
    return (
        <>
            <MotionConfig reducedMotion="user">
                <section className='w-full py-[80px] px-[70]'>
                    <div className='flex flex-col justify-center items-center'>
                        <motion.div {...reveal()} className='flex justify-center items-center gap-2 py-2 pl-3 pr-3 bg-[#E8F0FC] rounded-full text-[0.9rem] font-medium'>
                            <div className='w-[35px] h-[35px] bg-gradient-to-r from-[#2B53B4] to-[#55B1FC] rounded-full
                        flex justify-center items-center'>
                                <Check className="w-4 h-4 text-white font-semibold" strokeWidth={3} />
                            </div>
                            <span className='font-semibold'>FAQ<span className='text-[#2B53B4]'>S</span></span>
                        </motion.div>

                        <div className='text-base mt-8 flex flex-col justify-center items-center gap-4'>
                            <motion.h1 {...reveal(0.1)} className='text-4xl sm:text-5xl xl:text-6xl text-center font-semibold'>From Vision to <span className='text-[#2B53B4]'>Reality</span></motion.h1>
                            <motion.p {...reveal(0.2)} className='text-[1rem] text-[#9A9A9A] mt-2 max-w-[500px] text-center'>Transforming your ideas into reliable digital solutions through a clear, collaborative process from planning to launch.</motion.p>
                        </div>
                    </div>
                </section>
            </MotionConfig>
        </>
    );
}

export default FAQ;