// import React from 'react'
// import { MotionConfig, motion } from 'motion/react';
// import { Code, PenTool, Rocket, Search } from 'lucide-react';

// const steps = [
//     {
//         icon: Search,
//         title: 'Discover',
//         text: 'We discuss your goals, users and constraints, then agree on the scope.',
//     },
//     {
//         icon: PenTool,
//         title: 'Design',
//         text: 'We plan the screens and architecture for your review before development.',
//     },
//     {
//         icon: Code,
//         title: 'Build and test',
//         text: 'We develop in stages and test each one with your feedback.',
//     },
//     {
//         icon: Rocket,
//         title: 'Launch and support',
//         text: 'We deploy, help your team get started and keep the system maintained.',
//     },
// ];

// // runs when the element comes on screen (on refresh or on scroll)
// const reveal = (delay = 0) => ({
//     initial: { opacity: 0, y: 50 },
//     whileInView: { opacity: 1, y: 0 },
//     viewport: { once: true, amount: 0.3 },
//     transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
// });

// function OurWork() {
//     return (
//         <MotionConfig reducedMotion="user">
//             <section className='bg-[#0B0B0D] py-[80px] px-6 md:px-12 lg:px-[95px]'>
//                 <div className='flex flex-col justify-center items-center'>
//                     {/* <motion.div {...reveal()} className='flex justify-center items-center gap-2 py-2 pl-3 pr-3 border border-[#EB5C29]/40 bg-[#EB5C29]/10 text-white rounded-full text-[0.9rem] font-medium'>
//                         <div className='w-[35px] h-[35px] bg-gradient-to-r from-[#EB5C29] to-[#FFB17C] rounded-full
//                         flex justify-center items-center'>
//                             <Check className="w-4 h-4 text-white font-semibold" strokeWidth={3} />
//                         </div>
//                         <span className='font-semibold'>How we <span className='text-[#EB5C29]'> work</span></span>
//                     </motion.div> */}
//                     <div className="flex items-center gap-3">
//                         <span className="h-px w-10 bg-[#EB5C29]" />
//                         <span className="text-xs font-semibold tracking-[0.35em] text-[#EB5C29]">OUR Work</span>
//                     </div>
//                     <div className='text-base mt-8 flex flex-col justify-center items-center gap-4'>
//                         <motion.h1 {...reveal(0.1)} className='text-4xl sm:text-5xl xl:text-7xl text-center font-semibold text-white'>From Vision to <span className='text-white/40'>Reality</span></motion.h1>
//                         <motion.p {...reveal(0.2)} className='text-[1rem] text-zinc-400 mt-2 max-w-[500px] text-center'>Transforming your ideas into reliable digital solutions through a clear, collaborative process from planning to launch.</motion.p>
//                     </div>
//                 </div>

//                 {/* four step cards */}
//                 <div className='mt-13 mx-auto max-w-[1400px] grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
//                     {steps.map(({ icon: Icon, title, text }, i) => (
//                         <motion.div key={title} {...reveal(i * 0.15)} className='h-full'>
//                             <motion.div
//                                 whileHover={{ y: -12, scale: 1.03 }}
//                                 whileTap={{ scale: 0.97 }}
//                                 transition={{ type: 'spring', stiffness: 300, damping: 18 }}
//                                 className='group relative isolate h-full overflow-hidden rounded-3xl border border-white/10 bg-[#15100E] p-7 transition-all duration-500 hover:border-[#EB5C29] hover:shadow-2xl hover:shadow-[#EB5C29]/30'
//                             >
//                                 {/* orange fill rises from the bottom */}
//                                 <span className='absolute inset-0 -z-10 translate-y-full bg-gradient-to-br from-[#EB5C29] to-[#6B210D] transition-transform duration-500 ease-out group-hover:translate-y-0' />

//                                 {/* <span className='absolute right-5 top-4 text-5xl font-bold text-white/10 transition-all duration-500 group-hover:scale-125 group-hover:text-white/25'>
//                                     0{i + 1}
//                                 </span> */}

//                                 <div className='w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFB17C] to-[#EB5C29] flex justify-center items-center text-white transition-all duration-500 group-hover:rotate-[360deg] group-hover:from-white group-hover:to-white group-hover:text-[#EB5C29]'>
//                                     <Icon className='w-6 h-6' />
//                                 </div>

//                                 <h3 className='mt-6 text-xl font-semibold text-white'>{title}</h3>
//                                 <p className='mt-3 leading-relaxed text-zinc-400 transition-colors duration-500 group-hover:text-white/90'>{text}</p>
//                             </motion.div>
//                         </motion.div>
//                     ))}
//                 </div>
//             </section>
//         </MotionConfig>
//     );
// }

// export default OurWork;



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
            <section className="
                bg-[#0B0B0D]
                px-3 py-12
                min-[360px]:px-4
                min-[390px]:py-14
                min-[430px]:px-5
                min-[480px]:py-16
                min-[580px]:px-6
                min-[768px]:px-8 min-[768px]:py-20
                min-[992px]:px-10
                min-[1050px]:px-11
                min-[1130px]:px-12
                min-[1200px]:px-14 min-[1200px]:py-20
                min-[1280px]:px-16
                min-[1400px]:px-[95px] min-[1400px]:py-[80px]
            ">
                <div className='flex flex-col justify-center items-center'>

                    {/* <motion.div {...reveal()} className='flex justify-center items-center gap-2 py-2 pl-3 pr-3 border border-[#EB5C29]/40 bg-[#EB5C29]/10 text-white rounded-full text-[0.9rem] font-medium'>
                        <div className='w-[35px] h-[35px] bg-gradient-to-r from-[#EB5C29] to-[#FFB17C] rounded-full
                        flex justify-center items-center'>
                            <Check className="w-4 h-4 text-white font-semibold" strokeWidth={3} />
                        </div>
                        <span className='font-semibold'>How we <span className='text-[#EB5C29]'> work</span></span>
                    </motion.div> */}

                    <div className="flex items-center gap-3">
                        <span className="h-px w-10 bg-[#EB5C29]" />
                        <span className="text-xs font-semibold tracking-[0.35em] text-[#EB5C29]">
                            OUR Work
                        </span>
                    </div>

                    <div className='text-base mt-6 flex flex-col justify-center items-center gap-3
                        min-[390px]:mt-7
                        min-[480px]:mt-8 min-[480px]:gap-4
                    '>
                        <motion.h1
                            {...reveal(0.1)}
                            className='
                                text-[clamp(2rem,5vw,4.5rem)]
                                text-center font-semibold text-white
                                leading-tight
                            '
                        >
                            From Vision to <span className='text-white/40'>Reality</span>
                        </motion.h1>

                        <motion.p
                            {...reveal(0.2)}
                            className='
                                text-[13px] text-zinc-400 mt-2
                                max-w-[500px] px-2
                                leading-6 text-center
                                min-[390px]:text-sm
                                min-[480px]:text-base
                            '
                        >
                            Transforming your ideas into reliable digital solutions through a clear, collaborative process from planning to launch.
                        </motion.p>
                    </div>
                </div>

                {/* four step cards */}
                <div className="
                    mt-10 mx-auto w-full max-w-[1400px]
                    grid grid-cols-1 gap-4
                    min-[430px]:gap-5
                    min-[580px]:grid-cols-2 min-[580px]:gap-5
                    min-[768px]:gap-6
                    min-[992px]:grid-cols-4 min-[992px]:gap-4
                    min-[1050px]:gap-5
                    min-[1130px]:gap-6
                    min-[1200px]:gap-7
                    min-[1280px]:gap-8
                    min-[1400px]:mt-13
                ">
                    {steps.map(({ icon: Icon, title, text }, i) => (
                        <motion.div
                            key={title}
                            {...reveal(i * 0.15)}
                            className='h-full min-w-0'
                        >
                            <motion.div
                                whileHover={{ y: -12, scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                                className="
                                    group relative isolate h-full overflow-hidden
                                    rounded-3xl border border-white/10
                                    bg-[#15100E]
                                    p-4
                                    min-[360px]:p-5
                                    min-[430px]:p-6
                                    min-[580px]:p-5
                                    min-[768px]:p-6
                                    min-[992px]:p-4
                                    min-[1050px]:p-5
                                    min-[1200px]:p-6
                                    min-[1400px]:p-7
                                    transition-all duration-500
                                    hover:border-[#EB5C29]
                                    hover:shadow-2xl hover:shadow-[#EB5C29]/30
                                "
                            >
                                {/* orange fill rises from the bottom */}
                                <span className='absolute inset-0 -z-10 translate-y-full bg-gradient-to-br from-[#EB5C29] to-[#6B210D] transition-transform duration-500 ease-out group-hover:translate-y-0' />

                                {/* <span className='absolute right-5 top-4 text-5xl font-bold text-white/10 transition-all duration-500 group-hover:scale-125 group-hover:text-white/25'>
                                    0{i + 1}
                                </span> */}

                                <div className='w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFB17C] to-[#EB5C29] flex justify-center items-center text-white transition-all duration-500 group-hover:rotate-[360deg] group-hover:from-white group-hover:to-white group-hover:text-[#EB5C29]'>
                                    <Icon className='w-6 h-6' />
                                </div>

                                <h3 className='mt-6 text-xl font-semibold text-white'>
                                    {title}
                                </h3>

                                <p className='mt-3 leading-relaxed text-zinc-400 transition-colors duration-500 group-hover:text-white/90'>
                                    {text}
                                </p>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </MotionConfig>
    );
}

export default OurWork;
