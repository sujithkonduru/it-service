
// import { useEffect, useRef, useState } from "react";
// import ITUniverse from "./components/ITUniverse";
// import ProductsSection from "./components/ProductsSection";
// import EnergyTransition from "./components/EnergyTransition";
// import ServicesSection from "./components/ServicesSection";
// import ContactSection from "./components/ContactSection";
// import HeroBoard from './components/HeroBoard'
// // import Banner from "./components/Banner";
// import OurWork from "./components/OurWork";
// import Clients from "./components/Clients";
// import FAQ from "./components/FAQ";
// function Home() {
//   const portalRef = useRef(null);
//   const [mouse, setMouse] = useState({ x: 0, y: 0 });

//   useEffect(() => {
//     const portal = portalRef.current;
//     if (!portal) return;

//     const handleMouseMove = (event) => {
//       const rect = portal.getBoundingClientRect();

//       setMouse({
//         x: (event.clientX - rect.left) / rect.width - 0.5,
//         y: (event.clientY - rect.top) / rect.height - 0.5,
//       });
//     };

//     portal.addEventListener("pointermove", handleMouseMove);

//     return () => {
//       portal.removeEventListener("pointermove", handleMouseMove);
//     };
//   }, []);
//   const TICKER = [
//     "AI Products",
//     "Custom Software",
//     "Cloud Infrastructure",
//     "DevOps",
//     "Data Engineering",
//     "Product Design",
//   ];

//   return (
//     <>
//       <section className="bg-black">

//         {/* Hero and 3D infrastructure background */}
//         <section
//           id="home"
//           className="relative isolate grid min-h-[90vh] flex justify-between items-center gap-10 overflow-hidden px-6 py-12 md:px-12 lg:grid-cols-2 lg:px-20"
//         >
//           <div className="pointer-events-none absolute inset-0 z-0">
//             <ITUniverse />
//           </div>

//           <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/75 to-[#0B0B0D]/15" />
//           <div className="relative flex flex-col justify-center items-start z-10 max-w-3xl">
//             <p className="mb-6 text-xs font-semibold tracking-[0.35em] text-[#EB5C29]">
//               BUILD · INNOVATE · SCALE
//             </p>

//             <h1 className="text-5xl text-white font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
//               Engineering
//               <br />
//               what's <span className="text-[#EB5C29]">next.</span>
//             </h1>

//             <p className="mt-7 max-w-lg text-base leading-8 text-zinc-400 md:text-lg">
//               We build intelligent software, AI-powered products,
//               and dependable digital infrastructure.
//             </p>

//             <div className="mt-9 flex flex-wrap gap-4">
//               <a
//                 href="#services"
//                 className="rounded-md bg-[#EB5C29] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_35px_#EB5C2940]"
//               >
//                 Explore our services ↗
//               </a>

//               <a
//                 href="#products"
//                 className="rounded-md border border-white/15 bg-black/20 px-6 py-3.5 text-sm transition-all duration-300 hover:border-[#EB5C29] hover:text-[#EB5C29]"
//               >
//                 Explore products
//               </a>
//             </div>
//           </div>


//           <div
//             ref={portalRef}
//             className="relative z-10 flex min-h-[350px] items-center justify-center overflow-hidden sm:min-h-[450px]"
//           >
//             <div className="absolute h-72 w-72 rounded-full bg-[#EB5C29]/10 blur-[90px] sm:h-96 sm:w-96" />
//             <div className="relative flex aspect-square w-64 items-center justify-center rounded-full border border-[#EB5C29]/30 bg-[radial-gradient(circle,#29160f_0%,#15100e_45%,#0B0B0D_75%)] shadow-[0_0_80px_#EB5C2915] sm:w-80 lg:w-96">
//               <div className="absolute inset-5 rounded-full border border-[#EB5C29]/20" />
//               <div className="absolute inset-[14%] rounded-full border border-dashed border-[#EB5C29]/20" />
//               <div className="absolute inset-[27%] rounded-full border border-[#EB5C29]/15" />
//               <div className="orbit orbit-one">
//                 <div className="h-3 w-3 rounded-full bg-[#FFB17C] shadow-[0_0_18px_#EB5C29]" />
//               </div>
//               <div className="orbit orbit-two">
//                 <div className="h-2.5 w-2.5 rounded-full bg-[#EB5C29] shadow-[0_0_18px_#EB5C29]" />
//               </div>
//               <div className="orbit orbit-three">
//                 <div className="h-2 w-2 rounded-full bg-orange-200 shadow-[0_0_14px_#EB5C29]" />
//               </div>
//               <div
//                 className="relative z-10 aspect-square w-[40%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFB17C_0%,#EB5C29_40%,#6B210D_75%,#0B0B0D_100%)] shadow-[0_0_35px_#EB5C2960,0_0_90px_#EB5C2930] transition-transform duration-300 ease-out"
//                 style={{
//                   transform: `translate3d(${mouse.x * 24}px, ${mouse.y * 24}px, 0)`,
//                 }}
//               />
//             </div>
//           </div>

//           <div className="relative z-10 overflow-hidden border-y border-white/10 py-4">
//             <div className="hm-marquee flex w-max">
//               {[0, 1].map((copy) => (
//                 <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
//                   {[...TICKER, ...TICKER].map((item, i) => (
//                     <li key={i} className="flex items-center gap-8 pr-8 text-sm uppercase tracking-widest text-zinc-500">
//                       {item}
//                       <span className="text-[#EB5C29]">✦</span>
//                     </li>
//                   ))}
//                 </ul>
//               ))}
//             </div>
//           </div>
//         </section>

//         <EnergyTransition />
//         <ServicesSection />
//         <HeroBoard />
//         <OurWork />
//         <Clients />
//         <ProductsSection />
//         <FAQ />
//         <ContactSection />
//       </section>
//     </>
//   );
// }

// export default Home;



// import { useRef } from "react";
// import {
//   motion,
//   MotionConfig,
//   useMotionValue,
//   useReducedMotion,
//   useSpring,
//   useTransform,
// } from "motion/react";
// import { ArrowUpRight, ChevronDown, LayoutGrid, Sparkles } from "lucide-react";

// import ITUniverse from "./components/ITUniverse";
// import ProductsSection from "./components/ProductsSection";
// import EnergyTransition from "./components/EnergyTransition";
// import ServicesSection from "./components/ServicesSection";
// import ContactSection from "./components/ContactSection";
// import HeroBoard from "./components/HeroBoard";
// import OurWork from "./components/OurWork";
// import Clients from "./components/Clients";
// import FAQ from "./components/FAQ";
// import TechShowcase from "./components/TechShowcase";

// const TICKER = [
//   "AI Products",
//   "Custom Software",
//   "Cloud Infrastructure",
//   "DevOps",
//   "Data Engineering",
//   "Product Design",
// ];

// const ORBITS = [
//   { inset: "inset-0", dot: "h-3 w-3 bg-[#FFB17C]", duration: 14, start: 0 },
//   { inset: "inset-[14%]", dot: "h-2.5 w-2.5 bg-[#EB5C29]", duration: 10, start: 130 },
//   { inset: "inset-[27%]", dot: "h-2 w-2 bg-orange-200", duration: 7, start: 250 },
// ];

// const container = {
//   hidden: {},
//   show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
// };

// const fadeUp = {
//   hidden: { opacity: 0, y: 28 },
//   show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
// };

// function Portal() {
//   const portalRef = useRef(null);
//   const reduceMotion = useReducedMotion();

//   // Motion values update the orb without re-rendering the page
//   const mouseX = useMotionValue(0);
//   const mouseY = useMotionValue(0);
//   const spring = { stiffness: 120, damping: 15 };
//   const x = useSpring(useTransform(mouseX, [-0.5, 0.5], [-18, 18]), spring);
//   const y = useSpring(useTransform(mouseY, [-0.5, 0.5], [-18, 18]), spring);

//   const handlePointerMove = (event) => {
//     if (reduceMotion) return;
//     const rect = portalRef.current.getBoundingClientRect();
//     mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
//     mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
//   };

//   const resetPointer = () => {
//     mouseX.set(0);
//     mouseY.set(0);
//   };

//   return (
//     <motion.div
//       ref={portalRef}
//       onPointerMove={handlePointerMove}
//       onPointerLeave={resetPointer}
//       initial={{ opacity: 0, scale: 0.85 }}
//       animate={{ opacity: 1, scale: 1 }}
//       transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
//       className="relative flex items-center justify-center py-4"
//     >
//       <div className="absolute h-3/4 w-3/4 rounded-full bg-[#EB5C29]/10 blur-[90px]" />

//       <div className="relative flex aspect-square w-[min(72vw,16rem)] items-center justify-center rounded-full border border-[#EB5C29]/30 bg-[radial-gradient(circle,#29160f_0%,#15100e_45%,#0B0B0D_75%)] shadow-[0_0_80px_#EB5C2915] sm:w-80 xl:w-[28rem]">
//         <div className="absolute inset-5 rounded-full border border-[#EB5C29]/20" />
//         <div className="absolute inset-[14%] rounded-full border border-dashed border-[#EB5C29]/20" />
//         <div className="absolute inset-[27%] rounded-full border border-[#EB5C29]/15" />

//         {ORBITS.map((orbit) => (
//           <motion.div
//             key={orbit.duration}
//             className={`absolute rounded-full ${orbit.inset}`}
//             initial={{ rotate: orbit.start }}
//             animate={{ rotate: orbit.start + 360 }}
//             transition={{ duration: orbit.duration, ease: "linear", repeat: Infinity }}
//           >
//             <div
//               className={`absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_18px_#EB5C29] ${orbit.dot}`}
//             />
//           </motion.div>
//         ))}

//         <motion.div
//           style={{ x, y }}
//           className="relative z-10 aspect-square w-[40%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFB17C_0%,#EB5C29_40%,#6B210D_75%,#0B0B0D_100%)] shadow-[0_0_35px_#EB5C2960,0_0_90px_#EB5C2930]"
//         />
//       </div>
//     </motion.div>
//   );
// }

// function Ticker() {
//   return (
//     <div className="relative z-10 overflow-hidden border-y border-white/10 bg-black/30 py-4 backdrop-blur-sm">
//       <motion.div
//         className="flex w-max"
//         animate={{ x: ["0%", "-50%"] }}
//         transition={{ duration: 35, ease: "linear", repeat: Infinity }}
//       >
//         {[0, 1].map((copy) => (
//           <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
//             {[...TICKER, ...TICKER].map((item, i) => (
//               <li
//                 key={i}
//                 className="flex items-center gap-6 pr-6 text-xs uppercase tracking-[0.25em] text-zinc-500 sm:gap-8 sm:pr-8 sm:text-sm"
//               >
//                 {item}
//                 <Sparkles aria-hidden="true" className="h-4 w-4 text-[#EB5C29]" />
//               </li>
//             ))}
//           </ul>
//         ))}
//       </motion.div>
//     </div>
//   );
// }

// function Hero() {
//   return (
//     <MotionConfig reducedMotion="user">
//       <section id="home" className="relative isolate flex min-h-[100vh] flex-col overflow-hidden">
//         <div className="pointer-events-none absolute inset-0 z-0">
//           <ITUniverse />
//         </div>
//         <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/75 to-[#0B0B0D]/15" />

//         <div className="relative z-10 grid flex-1 items-center gap-10 px-6 py-12 pt-20 md:px-12 lg:grid-cols-2 lg:px-20">
//           <motion.div
//             variants={container}
//             initial="hidden"
//             animate="show"
//             className="flex max-w-3xl flex-col items-center text-center lg:items-start lg:text-left"
//           >
//             <motion.p
//               variants={fadeUp}
//               className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#EB5C29]/30 bg-[#EB5C29]/10 px-4 py-2 text-[0.65rem] font-semibold tracking-[0.3em] text-[#FFB17C] sm:text-xs"
//             >
//               <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
//               BUILD · INNOVATE · SCALE
//             </motion.p>

//             <h1 className="text-[clamp(2.75rem,9vw,5.8rem)] font-extrabold leading-[1] tracking-tighter text-white uppercase">
//               <motion.span variants={fadeUp} className="block">
//                 Engineering
//               </motion.span>
//               <motion.span variants={fadeUp} className="block pb-2">
//                 what's{" "}
//                 <span className="bg-gradient-to-r from-[#FFB17C] to-[#EB5C29] bg-clip-text text-transparent">
//                   next.
//                 </span>
//               </motion.span>
//             </h1>

//             <motion.p
//               variants={fadeUp}
//               className="mt-6 max-w-lg text-base leading-8 text-zinc-400 md:text-lg"
//             >
//               We build intelligent software, AI-powered products, and dependable
//               digital infrastructure.
//             </motion.p>

//             <motion.div
//               variants={fadeUp}
//               className="mt-9 flex w-full flex-col gap-4 sm:w-auto sm:flex-row"
//             >
//               <motion.a
//                 href="#services"
//                 whileHover={{ y: -4 }}
//                 whileTap={{ scale: 0.97 }}
//                 className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#EB5C29] px-7 py-3.5 text-sm font-semibold text-white transition-shadow hover:shadow-[0_8px_35px_#EB5C2960] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EB5C29]"
//               >
//                 Explore our services
//                 <ArrowUpRight
//                   aria-hidden="true"
//                   className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//                 />
//               </motion.a>

//               <motion.a
//                 href="#products"
//                 whileHover={{ y: -4 }}
//                 whileTap={{ scale: 0.97 }}
//                 className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-black/20 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#EB5C29] hover:text-[#EB5C29] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EB5C29]"
//               >
//                 <LayoutGrid
//                   aria-hidden="true"
//                   className="h-4 w-4 transition-transform group-hover:rotate-90"
//                 />
//                 Explore products
//               </motion.a>
//             </motion.div>
//           </motion.div>

//           <Portal />
//         </div>

//         {/* Bottom scroll button */}

//         <Ticker />
//       </section>
//     </MotionConfig>
//   );
// }

// function Home() {
//   return (
//     <main className="bg-black">
//       <Hero />
//       <div id="explore">
//         <EnergyTransition />
//       </div>
//       <ServicesSection />
//       <HeroBoard />
//       <OurWork />
//       <Clients />
//       <ProductsSection />
//       <TechShowcase />
//       <FAQ />
//       <ContactSection />
//     </main>
//   );
// }

// export default Home;


import { useRef } from "react";
import {
    motion,
    MotionConfig,
    useMotionValue,
    useReducedMotion,
    useSpring,
    useTransform,
} from "motion/react";

import {
    ArrowUpRight,
    LayoutGrid,
    Sparkles,
} from "lucide-react";

import ITUniverse from "./components/ITUniverse";
import ProductsSection from "./components/ProductsSection";
import EnergyTransition from "./components/EnergyTransition";
import ServicesSection from "./components/ServicesSection";
import ContactSection from "./components/ContactSection";
import HeroBoard from "./components/HeroBoard";
import OurWork from "./components/OurWork";
import Clients from "./components/Clients";
import FAQ from "./components/FAQ";
import TechShowcase from "./components/TechShowcase";

const TICKER = [
    "AI Products",
    "Custom Software",
    "Cloud Infrastructure",
    "DevOps",
    "Data Engineering",
    "Product Design",
];

const ORBITS = [
    {
        inset: "inset-0",
        dot: "h-3 w-3 bg-[#FFB17C]",
        duration: 14,
        start: 0,
    },
    {
        inset: "inset-[14%]",
        dot: "h-2.5 w-2.5 bg-[#EB5C29]",
        duration: 10,
        start: 130,
    },
    {
        inset: "inset-[27%]",
        dot: "h-2 w-2 bg-orange-200",
        duration: 7,
        start: 250,
    },
];

const container = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.1,
        },
    },
};

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 28,
    },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

function Portal() {
    const portalRef = useRef(null);
    const reduceMotion = useReducedMotion();

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const spring = {
        stiffness: 120,
        damping: 15,
    };

    const x = useSpring(
        useTransform(mouseX, [-0.5, 0.5], [-18, 18]),
        spring
    );

    const y = useSpring(
        useTransform(mouseY, [-0.5, 0.5], [-18, 18]),
        spring
    );

    const handlePointerMove = (event) => {
        if (reduceMotion || !portalRef.current) return;

        const rect =
            portalRef.current.getBoundingClientRect();

        mouseX.set(
            (event.clientX - rect.left) / rect.width - 0.5
        );

        mouseY.set(
            (event.clientY - rect.top) / rect.height - 0.5
        );
    };

    const resetPointer = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <motion.div
            ref={portalRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetPointer}
            initial={{
                opacity: 0,
                scale: 0.85,
            }}
            animate={{
                opacity: 1,
                scale: 1,
            }}
            transition={{
                duration: 1,
                ease: "easeOut",
                delay: 0.2,
            }}
            className="
                relative flex
                items-center justify-center

                w-full
                py-2

                min-[580px]:py-4
                min-[768px]:py-6
                min-[992px]:py-0
            "
        >
            {/* Background Glow */}
            <div
                className="
                    pointer-events-none
                    absolute
                    h-3/4 w-3/4
                    rounded-full
                    bg-[#EB5C29]/10
                    blur-[70px]

                    min-[768px]:blur-[90px]
                "
            />

            {/* Main Orbital Circle */}
            <div
                className="
                    relative
                    flex aspect-square
                    items-center justify-center
                    rounded-full

                    w-[min(65vw,13rem)]

                    min-[360px]:w-[min(65vw,14rem)]
                    min-[390px]:w-[min(65vw,15rem)]
                    min-[430px]:w-[min(65vw,16rem)]
                    min-[480px]:w-[min(65vw,17rem)]
                    min-[580px]:w-[19rem]
                    min-[768px]:w-[22rem]
                    min-[992px]:w-[min(34vw,25rem)]
                    min-[1050px]:w-[min(34vw,26rem)]
                    min-[1130px]:w-[min(35vw,27rem)]
                    min-[1200px]:w-[min(36vw,28rem)]
                    min-[1280px]:w-[min(37vw,28rem)]
                    min-[1400px]:w-[28rem]

                    border border-[#EB5C29]/30

                    bg-[radial-gradient(circle,#29160f_0%,#15100e_45%,#0B0B0D_75%)]

                    shadow-[0_0_80px_#EB5C2915]
                "
            >
                {/* Orbital Rings */}
                <div className="absolute inset-5 rounded-full border border-[#EB5C29]/20" />

                <div className="absolute inset-[14%] rounded-full border border-dashed border-[#EB5C29]/20" />

                <div className="absolute inset-[27%] rounded-full border border-[#EB5C29]/15" />

                {/* Rotating Orbits */}
                {ORBITS.map((orbit) => (
                    <motion.div
                        key={orbit.duration}
                        className={`absolute rounded-full ${orbit.inset}`}
                        initial={{
                            rotate: orbit.start,
                        }}
                        animate={{
                            rotate: orbit.start + 360,
                        }}
                        transition={{
                            duration: orbit.duration,
                            ease: "linear",
                            repeat: Infinity,
                        }}
                    >
                        <div
                            className={`
                                absolute left-1/2 top-0
                                -translate-x-1/2
                                -translate-y-1/2
                                rounded-full
                                shadow-[0_0_18px_#EB5C29]
                                ${orbit.dot}
                            `}
                        />
                    </motion.div>
                ))}

                {/* Center Orb */}
                <motion.div
                    style={{
                        x,
                        y,
                    }}
                    className="
                        relative z-10
                        aspect-square
                        w-[40%]
                        rounded-full

                        bg-[radial-gradient(circle_at_35%_30%,#FFB17C_0%,#EB5C29_40%,#6B210D_75%,#0B0B0D_100%)]

                        shadow-[0_0_35px_#EB5C2960,0_0_90px_#EB5C2930]
                    "
                />
            </div>
        </motion.div>
    );
}

function Ticker() {
    return (
        <div
            className="
                relative z-10
                overflow-hidden
                border-y border-white/10
                bg-black/30
                py-3
                backdrop-blur-sm

                min-[390px]:py-3.5
                min-[580px]:py-4
                min-[768px]:py-5
            "
        >
            <motion.div
                className="flex w-max"
                animate={{
                    x: ["0%", "-50%"],
                }}
                transition={{
                    duration: 35,
                    ease: "linear",
                    repeat: Infinity,
                }}
            >
                {[0, 1].map((copy) => (
                    <ul
                        key={copy}
                        aria-hidden={copy === 1}
                        className="flex shrink-0"
                    >
                        {[...TICKER, ...TICKER].map(
                            (item, i) => (
                                <li
                                    key={i}
                                    className="
                                        flex items-center
                                        gap-3 pr-4
                                        whitespace-nowrap

                                        text-[10px]
                                        uppercase
                                        tracking-[0.18em]
                                        text-zinc-500

                                        min-[390px]:gap-4
                                        min-[390px]:pr-5
                                        min-[480px]:text-[11px]
                                        min-[580px]:gap-6
                                        min-[580px]:pr-6
                                        min-[768px]:gap-8
                                        min-[768px]:pr-8
                                        min-[768px]:text-sm
                                    "
                                >
                                    {item}

                                    <Sparkles
                                        aria-hidden="true"
                                        className="
                                            h-3.5 w-3.5
                                            shrink-0
                                            text-[#EB5C29]

                                            min-[580px]:h-4
                                            min-[580px]:w-4
                                        "
                                    />
                                </li>
                            )
                        )}
                    </ul>
                ))}
            </motion.div>
        </div>
    );
}

function Hero() {
    return (
        <MotionConfig reducedMotion="user">
            <section
                id="home"
                className="
                    relative isolate
                    flex min-h-[100svh]
                    flex-col
                    overflow-hidden
                    bg-[#0B0B0D]

                    min-[992px]:min-h-screen
                "
            >
                {/* Background Scene */}
                <div
                    className="
                        pointer-events-none
                        absolute inset-0 z-0
                    "
                >
                    <ITUniverse />
                </div>

                {/* Background Overlay */}
                <div
                    className="
                        pointer-events-none
                        absolute inset-0 z-[1]

                        bg-gradient-to-r
                        from-[#0B0B0D]
                        via-[#0B0B0D]/75
                        to-[#0B0B0D]/15
                    "
                />

                {/* Hero Content */}
                <div
                    className="
                        relative z-10
                        grid flex-1
                        items-center
                        grid-cols-1
                        gap-5
                        px-1
                        pt-28
                        pb-8
                        min-[360px]:px-5
                        min-[390px]:gap-6
                        min-[430px]:px-6
                        min-[480px]:gap-8
                        min-[480px]:pt-32
                        min-[580px]:px-8
                        min-[580px]:py-12
                        min-[580px]:pt-32
                        min-[768px]:px-12
                        min-[768px]:gap-10
                        min-[992px]:grid-cols-2
                        min-[992px]:gap-6
                        min-[992px]:px-10
                        min-[992px]:pt-28
                        min-[1050px]:gap-8
                        min-[1050px]:px-12
                        min-[1130px]:gap-10
                        min-[1130px]:px-14
                        min-[1200px]:px-16
                        min-[1280px]px-20
                        min-[1400px]:px-20
                    "
                >
                    {/* Left Content */}
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="
                            mx-auto flex
                            w-full
                            max-w-3xl
                            flex-col
                            items-center
                            text-center

                            min-[992px]:mx-0
                            min-[992px]:items-start
                            min-[992px]:text-left
                        "
                    >
                        {/* Badge */}
                        <motion.p
                            variants={fadeUp}
                            className="
                                mb-4
                                inline-flex
                                items-center
                                gap-2

                                rounded-full
                                border border-[#EB5C29]/30
                                bg-[#EB5C29]/10

                                px-3 py-2

                                text-[9px]
                                font-semibold
                                tracking-[0.18em]
                                text-[#FFB17C]

                                min-[360px]:text-[10px]
                                min-[390px]:px-4
                                min-[480px]:mb-5
                                min-[480px]:text-[11px]
                                min-[580px]:mb-6
                                min-[580px]:text-xs
                                min-[580px]:tracking-[0.3em]
                            "
                        >
                            <Sparkles
                                aria-hidden="true"
                                className="
                                    h-3 w-3
                                    shrink-0
                                    min-[480px]:h-3.5
                                    min-[480px]:w-3.5
                                "
                            />

                            BUILD · INNOVATE · SCALE
                        </motion.p>

                        {/* Main Heading */}
                        <h1
                            className="
                                w-full
                                text-[clamp(2.25rem,10vw,3.5rem)]
                                font-extrabold
                                leading-[1.02]
                                tracking-tighter
                                text-white
                                uppercase

                                min-[360px]:text-[clamp(2.5rem,10vw,3.7rem)]

                                min-[390px]:text-[clamp(2.7rem,10vw,3.9rem)]

                                min-[430px]:text-[clamp(2.9rem,9.5vw,4.1rem)]

                                min-[480px]:text-[clamp(3.1rem,9vw,4.3rem)]

                                min-[580px]:text-[clamp(3.5rem,8vw,4.8rem)]

                                min-[768px]:text-[clamp(4rem,7vw,5.2rem)]

                                min-[992px]:text-[clamp(3rem,5vw,4.5rem)]

                                min-[1050px]:text-[clamp(3.2rem,5vw,4.7rem)]

                                min-[1130px]:text-[clamp(3.5rem,5vw,5rem)]

                                min-[1200px]:text-[clamp(3.8rem,5vw,5.3rem)]

                                min-[1280px]:text-[clamp(4rem,5vw,5.5rem)]

                                min-[1400px]:text-[5.8rem]
                            "
                        >
                            <motion.span
                                variants={fadeUp}
                                className="block"
                            >
                                Engineering
                            </motion.span>

                            <motion.span
                                variants={fadeUp}
                                className="
                                    block pb-2
                                    whitespace-nowrap
                                "
                            >
                                what's{" "}

                                <span
                                    className="
                                        bg-gradient-to-r
                                        from-[#FFB17C]
                                        to-[#EB5C29]
                                        bg-clip-text
                                        text-transparent
                                    "
                                >
                                    next.
                                </span>
                            </motion.span>
                        </h1>

                        {/* Description */}
                        <motion.p
                            variants={fadeUp}
                            className="
                                mt-4
                                max-w-lg

                                text-sm
                                leading-7
                                text-zinc-400

                                min-[390px]:text-[15px]

                                min-[480px]:mt-5
                                min-[480px]:text-base

                                min-[580px]:mt-6
                                min-[580px]:leading-8

                                min-[768px]:text-lg

                                min-[992px]:max-w-md

                                min-[1200px]:max-w-lg
                            "
                        >
                            We build intelligent software,
                            AI-powered products, and dependable
                            digital infrastructure.
                        </motion.p>

                        {/* Buttons */}
                        <motion.div
                            variants={fadeUp}
                            className="
                                mt-6
                                flex w-full
                                flex-col
                                gap-3

                                min-[430px]:mt-7
                                min-[480px]:w-auto
                                min-[480px]:flex-row
                                min-[480px]:gap-3

                                min-[580px]:mt-9
                                min-[580px]:gap-4
                            "
                        >
                            {/* Services Button */}
                            <motion.a
                                href="#services"
                                whileHover={{ y: -4 }}
                                whileTap={{ scale: 0.97 }}
                                className="
                                    group
                                    inline-flex
                                    items-center
                                    justify-center
                                    gap-2

                                    rounded-full
                                    bg-[#EB5C29]

                                    px-5 py-3

                                    text-xs
                                    font-semibold
                                    text-white

                                    whitespace-nowrap

                                    transition-shadow

                                    hover:shadow-[0_8px_35px_#EB5C2960]

                                    focus-visible:outline
                                    focus-visible:outline-2
                                    focus-visible:outline-offset-4
                                    focus-visible:outline-[#EB5C29]

                                    min-[390px]:px-6
                                    min-[430px]:px-5
                                    min-[480px]:px-5
                                    min-[580px]:px-7
                                    min-[580px]:py-3.5
                                    min-[580px]:text-sm
                                "
                            >
                                Explore our services

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="
                                        h-4 w-4
                                        shrink-0
                                        transition-transform

                                        group-hover:-translate-y-0.5
                                        group-hover:translate-x-0.5
                                    "
                                />
                            </motion.a>

                            {/* Products Button */}
                            <motion.a
                                href="#products"
                                whileHover={{ y: -4 }}
                                whileTap={{ scale: 0.97 }}
                                className="
                                    group
                                    inline-flex
                                    items-center
                                    justify-center
                                    gap-2

                                    rounded-full
                                    border border-white/15
                                    bg-black/20

                                    px-5 py-3

                                    text-xs
                                    font-semibold
                                    text-white
                                    whitespace-nowrap

                                    transition-colors

                                    hover:border-[#EB5C29]
                                    hover:text-[#EB5C29]

                                    focus-visible:outline
                                    focus-visible:outline-2
                                    focus-visible:outline-offset-4
                                    focus-visible:outline-[#EB5C29]

                                    min-[390px]:px-6
                                    min-[430px]:px-5
                                    min-[480px]:px-5
                                    min-[580px]:px-7
                                    min-[580px]:py-3.5
                                    min-[580px]:text-sm
                                "
                            >
                                <LayoutGrid
                                    aria-hidden="true"
                                    className="
                                        h-4 w-4
                                        shrink-0
                                        transition-transform
                                        group-hover:rotate-90
                                    "
                                />

                                Explore products
                            </motion.a>
                        </motion.div>
                    </motion.div>

                    {/* Right Portal */}
                    <Portal />
                </div>

                {/* Bottom Ticker */}
                <Ticker />

            </section>
        </MotionConfig>
    );
}

function Home() {
    return (
        <main className="overflow-hidden bg-black">
            <Hero />

            <div id="explore">
                <EnergyTransition />
            </div>

            <ServicesSection />

            <HeroBoard />

            <OurWork />

            <Clients />

            <ProductsSection />

            <TechShowcase />

            <FAQ />

            <ContactSection />
        </main>
    );
}

export default Home;
