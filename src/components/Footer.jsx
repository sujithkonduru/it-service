// import { MotionConfig, motion } from "motion/react";
// import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";

// // put your real page links here (icons come from the Font Awesome link in index.html)
// const socials = [
//     { name: "LinkedIn", icon: "fa-linkedin-in", href: "#" },
//     { name: "Instagram", icon: "fa-instagram", href: "#" },
//     { name: "Facebook", icon: "fa-facebook-f", href: "#" },
//     { name: "X", icon: "fa-x-twitter", href: "#" },
// ];

// const buttonLink = "#contact"; // or "mailto:your@email.com"

// const columns = [
//     {
//         title: "Company",
//         links: [
//             ["Home", "#home"],
//             ["Services", "#services"],
//             ["Products", "#products"],
//             ["Clients", "#clients"],
//             ["Contact", "#contact"],
//         ],
//     },
//     {
//         title: "Services",
//         links: [
//             "Website Development",
//             "Mobile Applications",
//             "Embedded Systems & IoT",
//             "Networking & Infrastructure",
//             "AI Agents & Automation",
//             "Custom Solutions",
//         ].map((name) => [name, "#services"]),
//     },
//     {
//         title: "Products",
//         links: [
//             ["Stackenzo EyeVision", "/products/eyevision"],
//             ["Hospital Management", "/products/hms"],
//             ["School Management", "/products/sms"],
//             ["HR Management", "/products/hrm"],
//             ["Billing Software", "/products/billing"],
//         ],
//     },
// ];

// // underline grows from the left on hover
// const underline =
//     "relative inline-block after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-[#EB5C29] after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100";

// // logo letters appear one after another
// const word = { hidden: {}, show: { transition: { staggerChildren: 0.06 } } };
// const item = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } };

// const reveal = (delay = 0) => ({
//     initial: { opacity: 0, y: 30 },
//     whileInView: { opacity: 1, y: 0 },
//     viewport: { once: true, amount: 0.2 },
//     transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
// });

// export default function Footer() {
//     return (
//         // <MotionConfig reducedMotion="user">
//         //     <footer
//         //         className="relative overflow-hidden bg-[#0B0B0D] text-white"
//         //         style={{ fontFamily: "'Inter Tight', Inter, sans-serif" }}
//         //     >
//         //         {/* soft white line and glow on top */}
//         //         <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#EB5C29] to-transparent" />
//         //         <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[700px] max-w-full -translate-x-1/2 rounded-full bg-[#EB5C29]/15 blur-[100px]" />

//         //         <div className="relative mx-auto max-w-[1400px] px-4 sm:px-8">
//         //             {/* call to action */}
//         //             <motion.div
//         //                 {...reveal()}
//         //                 className="flex flex-col items-start justify-between gap-8 border-b border-white/10 py-14 md:flex-row md:items-center"
//         //             >
//         //                 <div>
//         //                     <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">
//         //                         Have an idea?
//         //                         <br />
//         //                         <span className="text-white/40">Let's build it together.</span>
//         //                     </h2>
//         //                     <p className="mt-4 max-w-[460px] text-white/65">
//         //                         Great technology begins with a conversation. Tell us what you're imagining.
//         //                     </p>
//         //                 </div>

//         //                 <a
//         //                     href={buttonLink}
//         //                     className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-[#EB5C29] py-2 pl-7 pr-2 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#EB5C29]/40"
//         //                 >
//         //                     Start a Conversation
//         //                     <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#EB5C29] transition-transform duration-500 group-hover:rotate-45">
//         //                         <ArrowUpRight size={20} />
//         //                     </span>
//         //                 </a>
//         //             </motion.div>

//         //             <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
//         //                 {/* logo, about and social icons */}
//         //                 <motion.div {...reveal(0.1)}>
//         //                     <motion.a
//         //                         href="#home"
//         //                         aria-label="Stackenzo IT Department"
//         //                         initial="hidden"
//         //                         whileInView="show"
//         //                         viewport={{ once: true }}
//         //                         whileHover={{ scale: 1.04 }}
//         //                         whileTap={{ scale: 0.94 }}
//         //                         className="relative z-10 inline-flex shrink-0 flex-col"
//         //                     >
//         //                         <motion.span
//         //                             variants={word}
//         //                             className="text-xl font-extrabold tracking-tight text-[#EB5C29] sm:text-2xl"
//         //                         >
//         //                             {"Stackenzo".split("").map((letter, i) => (
//         //                                 <motion.span key={i} variants={item} className="inline-block">
//         //                                     {letter}
//         //                                 </motion.span>
//         //                             ))}
//         //                         </motion.span>

//         //                         <motion.span
//         //                             variants={{
//         //                                 hidden: { opacity: 0, letterSpacing: "10px" },
//         //                                 show: { opacity: 1, letterSpacing: "4px", transition: { delay: 0.7, duration: 0.6 } },
//         //                             }}
//         //                             className="whitespace-nowrap text-[8px] text-zinc-400 sm:text-[9px]"
//         //                         >
//         //                             IT DEPARTMENT
//         //                         </motion.span>
//         //                     </motion.a>
//         //                     <p className="mt-5 max-w-[300px] leading-relaxed text-white/65">
//         //                         Engineering ideas into reality. Building technology for tomorrow.
//         //                     </p>
//         //                     <p className="mt-4 flex items-center gap-2 text-sm text-white/65">
//         //                         <MapPin size={16} className="text-[#EB5C29]" />
//         //                         Nellore, Andhra Pradesh, India
//         //                     </p>

//         //                     <div className="mt-6 flex flex-wrap gap-3">
//         //                         {socials.map(({ name, icon, href }) => (
//         //                             <motion.a
//         //                                 key={name}
//         //                                 // href={href}
//         //                                 aria-label={name}
//         //                                 title={name}
//         //                                 target={href === "#" ? undefined : "_blank"}
//         //                                 rel="noreferrer"
//         //                                 whileHover={{ y: -6, rotate: 8 }}
//         //                                 whileTap={{ scale: 0.9 }}
//         //                                 className="flex cursor-pointer h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-colors duration-300 hover:border-transparent hover:bg-[#EB5C29] hover:text-white"
//         //                             >
//         //                                 <i className={`fa-brands ${icon} text-lg`} aria-hidden="true" />
//         //                             </motion.a>
//         //                         ))}
//         //                     </div>
//         //                 </motion.div>

//         //                 {/* link columns */}
//         //                 {columns.map((column, i) => (
//         //                     <motion.nav key={column.title} {...reveal(0.2 + i * 0.1)} aria-label={column.title}>
//         //                         <h3 className="text-lg font-semibold text-[#EB5C29]">{column.title}</h3>
//         //                         <ul className="mt-5 space-y-3">
//         //                             {column.links.map(([name, href]) => (
//         //                                 <li key={name}>
//         //                                     <a href={href} className={`${underline} text-white/65 transition-colors hover:text-white`}>
//         //                                         {name}
//         //                                     </a>
//         //                                 </li>
//         //                             ))}
//         //                         </ul>
//         //                     </motion.nav>
//         //                 ))}
//         //             </div>

//         //             {/* bottom bar */}
//         //             <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-sm text-white/55 sm:flex-row">
//         //                 <p className="text-center">© {new Date().getFullYear()} Stackenzo Private Limited. All rights reserved.</p>
//         //                 <button
//         //                     type="button"
//         //                     onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//         //                     className="group flex cursor-pointer items-center gap-2 transition-colors hover:text-white"
//         //                 >
//         //                     <span className={underline}>Back to top</span>
//         //                     <ArrowUp size={16} className="transition-transform group-hover:-translate-y-1" />
//         //                 </button>
//         //             </div>
//         //         </div>

//         //         {/* large faded name */}
//         //         <p aria-hidden="true" className="pointer-events-none select-none bg-gradient-to-b from-[#EB5C29]/45 to-transparent bg-clip-text text-center text-[15vw] font-bold leading-[0.8] text-transparent">
//         //             STACKENZO
//         //         </p>
//         //     </footer>
//         // </MotionConfig>

//         <MotionConfig reducedMotion="user">
//             <footer
//                 className="relative overflow-hidden bg-[#0B0B0D] text-white"
//                 style={{ fontFamily: "'Inter Tight', Inter, sans-serif" }}
//             >
//                 {/* Top glow */}
//                 <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#EB5C29] to-transparent" />
//                 <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[700px] max-w-full -translate-x-1/2 rounded-full bg-[#EB5C29]/15 blur-[100px]" />

//                 <div className="
//       relative mx-auto w-full max-w-[1440px]
//       px-3
//       min-[360px]:px-4
//       min-[390px]:px-5
//       min-[430px]:px-6
//       min-[480px]:px-7
//       min-[580px]:px-8
//       min-[768px]:px-8
//       min-[992px]:px-7
//       min-[1050px]:px-8
//       min-[1130px]:px-9
//       min-[1200px]:px-10
//       min-[1280px]:px-11
//       min-[1400px]:px-12
//     ">

//                     {/* Call to action */}
//                     <motion.div
//                         {...reveal()}
//                         className="
//           flex flex-col items-start justify-between
//           gap-6 border-b border-white/10
//           py-9
//           min-[390px]:py-10
//           min-[480px]:gap-7
//           min-[580px]:py-12
//           min-[768px]:py-14
//           min-[992px]:flex-row min-[992px]:items-center
//           min-[1050px]:gap-6
//           min-[1200px]:gap-8
//         "
//                     >
//                         <div className="min-w-0">
//                             <h2 className="
//             text-[clamp(1.5rem,3.2vw,3rem)]
//             font-semibold leading-[1.15]
//           ">
//                                 Have an idea?
//                                 <br />
//                                 <span className="text-white/40">
//                                     Let's build it together.
//                                 </span>
//                             </h2>

//                             <p className="
//             mt-3 max-w-[460px]
//             text-[clamp(0.75rem,1.1vw,1rem)]
//             leading-relaxed text-white/65
//             min-[580px]:mt-4
//           ">
//                                 Great technology begins with a conversation. Tell us what you're imagining.
//                             </p>
//                         </div>

//                         <a
//                             href={buttonLink}
//                             className="
//             group inline-flex shrink-0 items-center gap-2
//             rounded-full bg-[#EB5C29]
//             py-1.5 pl-4 pr-1.5
//             text-[clamp(0.7rem,0.9vw,0.95rem)]
//             font-semibold text-white
//             transition-all duration-300
//             hover:-translate-y-1
//             hover:shadow-xl hover:shadow-[#EB5C29]/40
//             min-[390px]:gap-3 min-[390px]:pl-5 min-[390px]:pr-2
//             min-[580px]:gap-4 min-[580px]:py-2 min-[580px]:pl-7
//           "
//                         >
//                             Start a Conversation

//                             <span className="
//             flex h-9 w-9 items-center justify-center
//             rounded-full bg-white text-[#EB5C29]
//             transition-transform duration-500
//             group-hover:rotate-45
//             min-[390px]:h-10 min-[390px]:w-10
//             min-[580px]:h-11 min-[580px]:w-11
//           ">
//                                 <ArrowUpRight className="h-4 w-4 min-[580px]:h-5 min-[580px]:w-5" />
//                             </span>
//                         </a>
//                     </motion.div>

//                     {/* Footer columns */}
//                     <div className="
//         grid grid-cols-1
//         gap-8 py-9
//         min-[480px]:grid-cols-2 min-[480px]:gap-9
//         min-[580px]:gap-10
//         min-[768px]:gap-12 min-[768px]:py-12
//         min-[992px]:grid-cols-[1.3fr_1fr_1fr_1fr]
//         min-[992px]:gap-6
//         min-[1050px]:gap-7
//         min-[1130px]:gap-8
//         min-[1200px]:gap-9
//         min-[1280px]:gap-10
//         min-[1400px]:gap-12
//       ">

//                         {/* Logo, about and social icons */}
//                         <motion.div {...reveal(0.1)} className="min-w-0">
//                             <motion.a
//                                 href="#home"
//                                 aria-label="Stackenzo IT Department"
//                                 initial="hidden"
//                                 whileInView="show"
//                                 viewport={{ once: true }}
//                                 whileHover={{ scale: 1.04 }}
//                                 whileTap={{ scale: 0.94 }}
//                                 className="relative z-10 inline-flex shrink-0 flex-col"
//                             >
//                                 <motion.span
//                                     variants={word}
//                                     className="
//                 text-lg font-extrabold tracking-tight text-[#EB5C29]
//                 min-[390px]:text-xl
//                 min-[580px]:text-2xl
//               "
//                                 >
//                                     {"Stackenzo".split("").map((letter, i) => (
//                                         <motion.span key={i} variants={item} className="inline-block">
//                                             {letter}
//                                         </motion.span>
//                                     ))}
//                                 </motion.span>

//                                 <motion.span
//                                     variants={{
//                                         hidden: { opacity: 0, letterSpacing: "10px" },
//                                         show: {
//                                             opacity: 1,
//                                             letterSpacing: "4px",
//                                             transition: { delay: 0.7, duration: 0.6 },
//                                         },
//                                     }}
//                                     className="
//                 whitespace-nowrap text-[7px] text-zinc-400
//                 min-[390px]:text-[8px]
//                 min-[580px]:text-[9px]
//               "
//                                 >
//                                     IT DEPARTMENT
//                                 </motion.span>
//                             </motion.a>

//                             <p className="
//             mt-4 max-w-[300px]
//             text-[clamp(0.75rem,0.95vw,0.9rem)]
//             leading-relaxed text-white/65
//             min-[580px]:mt-5
//           ">
//                                 Engineering ideas into reality. Building technology for tomorrow.
//                             </p>

//                             <p className="
//             mt-3 flex items-center gap-2
//             text-[clamp(0.7rem,0.9vw,0.875rem)]
//             text-white/65
//             min-[580px]:mt-4
//           ">
//                                 <MapPin size={15} className="shrink-0 text-[#EB5C29] min-[580px]:h-4 min-[580px]:w-4" />
//                                 Nellore, Andhra Pradesh, India
//                             </p>

//                             {/* Social icons */}
//                             <div className="
//             mt-5 flex flex-wrap gap-2
//             min-[390px]:gap-2.5
//             min-[580px]:mt-6 min-[580px]:gap-3
//           ">
//                                 {socials.map(({ name, icon, href }) => (
//                                     <motion.a
//                                         key={name}
//                                         aria-label={name}
//                                         title={name}
//                                         target={href === "#" ? undefined : "_blank"}
//                                         rel="noreferrer"
//                                         whileHover={{ y: -6, rotate: 8 }}
//                                         whileTap={{ scale: 0.9 }}
//                                         className="
//                   flex h-9 w-9 cursor-pointer items-center justify-center
//                   rounded-full border border-white/15 bg-white/5
//                   transition-colors duration-300
//                   hover:border-transparent hover:bg-[#EB5C29] hover:text-white
//                   min-[390px]:h-10 min-[390px]:w-10
//                   min-[580px]:h-11 min-[580px]:w-11
//                 "
//                                     >
//                                         <i
//                                             className={`fa-brands ${icon} text-base min-[580px]:text-lg`}
//                                             aria-hidden="true"
//                                         />
//                                     </motion.a>
//                                 ))}
//                             </div>
//                         </motion.div>

//                         {/* Link columns */}
//                         {columns.map((column, i) => (
//                             <motion.nav
//                                 key={column.title}
//                                 {...reveal(0.2 + i * 0.1)}
//                                 aria-label={column.title}
//                                 className="min-w-0"
//                             >
//                                 <h3 className="
//               text-[clamp(0.9rem,1.25vw,1.125rem)]
//               font-semibold text-[#EB5C29]
//             ">
//                                     {column.title}
//                                 </h3>

//                                 <ul className="
//               mt-3 space-y-2
//               min-[580px]:mt-4 min-[580px]:space-y-3
//               min-[768px]:mt-5
//             ">
//                                     {column.links.map(([name, href]) => (
//                                         <li key={name}>
//                                             <a
//                                                 href={href}
//                                                 className={`
//                       ${underline}
//                       text-[clamp(0.72rem,0.95vw,0.9rem)]
//                       leading-relaxed text-white/65
//                       transition-colors hover:text-white
//                     `}
//                                             >
//                                                 {name}
//                                             </a>
//                                         </li>
//                                     ))}
//                                 </ul>
//                             </motion.nav>
//                         ))}
//                     </div>

//                     {/* Bottom bar */}
//                     <div className="
//         flex flex-col items-center justify-between
//         gap-3 border-t border-white/10
//         py-5 text-center
//         text-[clamp(0.65rem,0.85vw,0.875rem)]
//         text-white/55
//         min-[580px]:gap-4 min-[580px]:py-6
//         min-[768px]:flex-row min-[768px]:text-left
//       ">
//                         <p>
//                             © {new Date().getFullYear()} Stackenzo Private Limited. All rights reserved.
//                         </p>

//                         <button
//                             type="button"
//                             onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
//                             className="
//             group flex cursor-pointer items-center gap-2
//             transition-colors hover:text-white
//           "
//                         >
//                             <span className={underline}>Back to top</span>
//                             <ArrowUp size={15} className="transition-transform group-hover:-translate-y-1 min-[580px]:h-4 min-[580px]:w-4" />
//                         </button>
//                     </div>
//                 </div>

//                 {/* Large faded name */}
//                 <p
//                     aria-hidden="true"
//                     className="
//         pointer-events-none select-none
//         bg-gradient-to-b from-[#EB5C29]/45 to-transparent
//         bg-clip-text text-center font-bold
//         text-[clamp(2.8rem,15vw,13rem)]
//         leading-[0.8] text-transparent
//       "
//                 >
//                     STACKENZO
//                 </p>
//             </footer>
//         </MotionConfig>
//     );
// }


import { MotionConfig, motion } from "motion/react";
import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import logo from "../assets/navbar/logo1.png";

// put your real page links here (icons come from the Font Awesome link in index.html)
const socials = [
    { name: "LinkedIn", icon: "fa-linkedin-in", href: "#" },
    { name: "Instagram", icon: "fa-instagram", href: "#" },
    { name: "Facebook", icon: "fa-facebook-f", href: "#" },
    { name: "X", icon: "fa-x-twitter", href: "#" },
];

const buttonLink = "#contact"; // or "mailto:your@email.com"

const columns = [
    {
        title: "Company",
        links: [
            ["Home", "#home"],
            ["Services", "#services"],
            ["Products", "#products"],
            ["Clients", "#clients"],
            ["Contact", "#contact"],
        ],
    },
    {
        title: "Services",
        links: [
            "Website Development",
            "Mobile Applications",
            "Embedded Systems & IoT",
            "Networking & Infrastructure",
            "AI Agents & Automation",
            "Custom Solutions",
        ].map((name) => [name, "#services"]),
    },
    {
        title: "Products",
        links: [
            ["Stackenzo EyeVision", "/products/eyevision"],
            ["Hospital Management", "/products/hms"],
            ["School Management", "/products/sms"],
            ["HR Management", "/products/hrm"],
            ["Billing Software", "/products/billing"],
        ],
    },
];

// underline grows from the left on hover
const underline =
    "relative inline-block after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:rounded-full after:bg-white after:transition-transform after:duration-300 hover:after:scale-x-100 focus-visible:after:scale-x-100";

const reveal = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Footer() {
    return (
        <MotionConfig reducedMotion="user">
            <footer
                className="relative overflow-hidden bg-gradient-to-b from-[#2B53B4] to-[#2B53B4] text-white"
                style={{ fontFamily: "'Inter Tight', Inter, sans-serif" }}
            >
                {/* soft white line and glow on top */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[700px] max-w-full -translate-x-1/2 rounded-full bg[#2B53B4]/15 blur-[100px]" />

                <div className="relative mx-auto max-w-[1400px] px-3">
                    {/* call to action */}
                    <motion.div
                        {...reveal()}
                        className="flex flex-col items-start justify-between gap-8 border-b border-white/25 py-14 md:flex-row md:items-center"
                    >
                        <div>
                            <h2 className="text-3xl font-semibold leading-tight sm:text-5xl">
                                Have an idea?
                                <br />
                                <span className="text-white">Let's build it together.</span>
                            </h2>
                            <p className="mt-4 max-w-[460px] text-white/90">
                                Great technology begins with a conversation. Tell us what you're imagining.
                            </p>
                        </div>

                        <a
                            href={buttonLink}
                            className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-white py-2 pl-7 pr-2 font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0f2a6b]/40"
                        >
                            Start a Conversation
                            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#55B1FC] to-[#2B53B4] text-white transition-transform duration-500 group-hover:rotate-45">
                                <ArrowUpRight size={20} />
                            </span>
                        </a>
                    </motion.div>

                    <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
                        {/* logo, about and social icons */}
                        <motion.div {...reveal(0.1)}>
                            <a href="#home" className="flex items-center gap-3">
                                <img src={logo} alt="Stackenzo logo" className="h-12 w-12 object-contain" />
                                <span className="text-xl font-semibold">STACKENZO IT</span>
                            </a>
                            <p className="mt-5 max-w-[300px] leading-relaxed text-white/90">
                                Engineering ideas into reality. Building technology for tomorrow.
                            </p>
                            <p className="mt-4 flex items-center gap-2 text-sm text-white/90">
                                <MapPin size={16} className="text-white" />
                                Nellore, Andhra Pradesh, India
                            </p>

                            <div className="mt-6 flex flex-wrap gap-3">
                                {socials.map(({ name, icon, href }) => (
                                    <motion.a
                                        key={name}
                                        href={href}
                                        aria-label={name}
                                        title={name}
                                        target={href === "#" ? undefined : "_blank"}
                                        rel="noreferrer"
                                        whileHover={{ y: -6, rotate: 8 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/15 transition-colors duration-300 hover:border-transparent hover:bg-white hover:text-[#2B53B4]"
                                    >
                                        <i className={`fa-brands ${icon} text-lg`} aria-hidden="true" />
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>

                        {/* link columns */}
                        {columns.map((column, i) => (
                            <motion.nav key={column.title} {...reveal(0.2 + i * 0.1)} aria-label={column.title}>
                                <h3 className="text-lg font-semibold">{column.title}</h3>
                                <ul className="mt-5 space-y-3">
                                    {column.links.map(([name, href]) => (
                                        <li key={name}>
                                            <a href={href} className={`${underline} text-white/90 transition-colors hover:text-white`}>
                                                {name}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </motion.nav>
                        ))}
                    </div>

                    {/* bottom bar */}
                    <div className="flex flex-col items-center justify-between gap-4 border-t border-white/25 py-6 text-sm text-white/85 sm:flex-row">
                        <p className="text-center">© {new Date().getFullYear()} Stackenzo Private Limited. All rights reserved.</p>
                        <button
                            type="button"
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            className="group flex cursor-pointer items-center gap-2 transition-colors hover:text-white"
                        >
                            <span className={underline}>Back to top</span>
                            <ArrowUp size={16} className="transition-transform group-hover:-translate-y-1" />
                        </button>
                    </div>
                </div>

                {/* large faded name */}
                <p aria-hidden="true" className="pointer-events-none select-none bg-gradient-to-b from-white/25 to-transparent bg-clip-text text-center text-[15vw] font-bold leading-[0.8] text-transparent">
                    STACKENZO
                </p>
            </footer>
        </MotionConfig>
    );
}