import { MotionConfig, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { MessagesSquare, Target, ClipboardCheck, Headset } from "lucide-react";
function Stackenzo() {

    const processSteps = [
        {
            id: 1,
            number: "01",
            title: "Clear Communication",
            description:
                "We agree on the scope early and keep you updated at every stage.",
            icon: MessagesSquare,
        },
        {
            id: 2,
            number: "02",
            title: "Built for You",
            description:
                "We design each solution around your users, workflow and constraints.",
            icon: Target,
        },
        {
            id: 3,
            number: "03",
            title: "Tested in Stages",
            description:
                "We test as we build and improve the work using your feedback.",
            icon: ClipboardCheck,
        },
        {
            id: 4,
            number: "04",
            title: "Support After Launch",
            description:
                "We help your team get started and keep the system maintained.",
            icon: Headset,
        },
    ];


    const reveal = (delay = 0) => ({
        initial: { opacity: 0, y: 50 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { dutaion: 0.7, delay, ease: [0.22, 1, 0.39, 1] }
    })
    return (
        <>
            <MotionConfig reducedMotion='user'>
                <section className='w-full overflow-hidden px-4 py-14 sm:px-8 sm:py-[80px] lg:px-[70px]'>
                    <div className="flex justify-center items-center flex-col mb-6 sm:mb-10">
                        <motion.div {...reveal()} className='flex items-center gap-2 py-2 pl-2 pr-3 bg-[#E8F0FC] rounded-full text-[0.8rem] sm:text-[0.9rem] font-semibold'>
                            <div className='w-[30px] h-[30px] sm:w-[35px] sm:h-[35px] shrink-0 bg-gradient-to-r from-[#2B53B4] to-[#55B1FC] rounded-full flex justify-center items-center'>
                                <Check className='w-4 h-4 text-white' strokeWidth={3} />
                            </div>
                            <span>Why <span className='text-[#2B53B4]'>Stackenzo</span></span>
                        </motion.div>

                        <motion.h1 {...reveal(0.1)} className='mt-5 sm:mt-8 text-balance text-3xl sm:text-5xl xl:text-6xl text-center font-semibold'>
                            Built Around <span className='text-[#2B53B4] animate-pulse'>Your Goals</span>
                        </motion.h1>
                        <motion.p {...reveal(0.2)} className='mt-4 sm:mt-6 max-w-[500px] text-center text-sm sm:text-base text-[#6B6B6B]'>
                            What you can expect when you work with us.
                        </motion.p>
                    </div>

                    {/* cards: 1 on phones, 2 on tablets, fixed width on large screens */}

                    <div className="mt-6 sm:mt-10 w-full">
                        <div className="mx-auto flex max-w-[1400px] justify-center items-stretch gap-4 sm:gap-5 flex-wrap">
                            {processSteps.map((process, index) => {
                                const Icon = process.icon
                                return (
                                    <motion.div {...reveal(0.4)} key={index}
                                        whileHover={{ y: -12, scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                                        className="w-full max-w-[420px] sm:max-w-none sm:w-[calc(50%-0.625rem)] lg:w-[330px] group relative overflow-hidden isolate flex justify-start items-start flex-col py-5 px-4 sm:py-6 bg-white shadow-[0_4px_20px_#55B1FC40] border border-[#E8F0FC] rounded-xl cursor-pointer">
                                        <div className="bg-gradient-to-br from-[#55B1FC] to-[#2B53B4] w-[50px] h-[50px] sm:w-[60px] sm:h-[60px] shrink-0 flex justify-center items-center shadow-md rounded-full">
                                            <Icon className='text-white' size="25" />
                                        </div>

                                        <div className="flex justify-start items-start flex-col gap-2 sm:gap-3 mt-5 sm:mt-7 ml-1 sm:ml-2">
                                            <h2 className='text-[1.15rem] sm:text-[1.3rem] font-medium'>{process.title}</h2>
                                            <p className="text-black/70 text-[0.85rem] sm:text-[0.9rem] leading-relaxed">{process.description}</p>
                                        </div>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </div>
                </section>
            </MotionConfig>

        </>
    );
}

export default Stackenzo;