
// import { useRef, useState } from "react";
// import ProductsParticleField from "./ProductsParticleField";

// import eyevisionImage from "../assets/EYEVISION.png";
// import hmsImage from "../assets/HMS.png";
// import smsImage from "../assets/SMS.png";
// import hrmImage from "../assets/HRM.png";
// import billingImage from "../assets/BILLING.png";

// const products = [
//   {
//     id: "eyevision",
//     number: "01",
//     name: "Stackenzo EyeVision",
//     category: "AI & COMPUTER VISION",
//     description:
//       "Transform ordinary camera systems into intelligent monitoring solutions with real-time detection, visual analytics and actionable insights.",
//     highlights: [
//       "AI-powered video analytics",
//       "Real-time object detection",
//       "Intelligent monitoring",
//     ],
//     slug: "eyevision",
//     accent: "EYE",
//     image: eyevisionImage,
//   },
//   {
//     id: "hms",
//     number: "02",
//     name: "Hospital Management System",
//     category: "HEALTHCARE TECHNOLOGY",
//     description:
//       "Manage hospital operations through one connected platform, covering patient registration, consultations, laboratory, pharmacy, billing and admissions.",
//     highlights: [
//       "Patient management",
//       "Clinical workflows",
//       "Billing & administration",
//     ],
//     slug: "hms",
//     accent: "CARE",
//     image: hmsImage,
//   },
//   {
//     id: "sms",
//     number: "03",
//     name: "School Management System",
//     category: "EDUCATION TECHNOLOGY",
//     description:
//       "Bring school administration, student information, staff coordination, attendance and communication together in one platform.",
//     highlights: [
//       "Student & staff management",
//       "Attendance & timetables",
//       "School communication",
//     ],
//     slug: "sms",
//     accent: "CAMPUS",
//     image: smsImage,
//   },
//   {
//     id: "hrm",
//     number: "04",
//     name: "Human Resource Management",
//     category: "WORKFORCE MANAGEMENT",
//     description:
//       "Simplify workforce operations with employee records, attendance tracking, shift scheduling, leave management and administrative tools.",
//     highlights: [
//       "Employee management",
//       "Attendance & shift tracking",
//       "Leave & approvals",
//     ],
//     slug: "hrm",
//     accent: "PEOPLE",
//     image: hrmImage,
//   },
//   {
//     id: "billing",
//     number: "05",
//     name: "Billing Software",
//     category: "BUSINESS AUTOMATION",
//     description:
//       "Streamline everyday billing operations with organised invoices, transaction records and business-focused billing workflows.",
//     highlights: [
//       "Invoice management",
//       "Transaction records",
//       "Billing workflows",
//     ],
//     slug: "billing",
//     accent: "BILL",
//     image: billingImage,
//   },
// ];

// function ProductCard({ product, onActivate, onDeactivate }) {
//   return (
//     <article
//       tabIndex={0}
//       onMouseEnter={onActivate}
//       onMouseLeave={onDeactivate}
//       onFocus={onActivate}
//       onBlur={(event) => {
//         if (!event.currentTarget.contains(event.relatedTarget)) {
//           onDeactivate();
//         }
//       }}
//       className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111113]/75 shadow-[0_10px_40px_rgba(0,0,0,0.15)] outline-none backdrop-blur-[3px] transition-all duration-500 hover:-translate-y-2 hover:border-[#EB5C29]/50 hover:bg-[#151517]/85 focus-visible:border-[#EB5C29]/60"
//     >
//       {/* Product image */}
//       <div className="relative h-52 overflow-hidden bg-[#171719] sm:h-56">
//         <img
//           src={product.image}
//           alt={`${product.name} product showcase`}
//           loading="lazy"
//           className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
//         />

//         {/* Dark image overlay */}
//         <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-black/10 to-black/30" />

//         {/* Orange glow */}
//         <div className="pointer-events-none absolute -bottom-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#EB5C29]/20 blur-[70px] transition-all duration-500 group-hover:bg-[#EB5C29]/40" />

//         {/* Grid overlay */}
//         <div
//           className="pointer-events-none absolute inset-0 opacity-20"
//           style={{
//             backgroundImage:
//               "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
//             backgroundSize: "28px 28px",
//           }}
//         />

//         {/* Product number */}
//         <span className="absolute left-5 top-5 z-10 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[9px] font-semibold tracking-[0.2em] text-white/80 backdrop-blur-md">
//           PRODUCT / {product.number}
//         </span>

//         {/* Product accent */}
//         <span className="absolute bottom-5 right-5 z-10 text-[11px] font-bold tracking-[0.25em] text-white/70 drop-shadow-lg">
//           {product.accent}
//         </span>

//         {/* Bottom brand label */}
//         <div className="absolute bottom-4 left-5 z-10 text-[8px] tracking-[0.18em] text-white/60">
//           STACKENZO / TECHNOLOGY
//         </div>
//       </div>

//       {/* Product information */}
//       <div className="relative flex flex-1 flex-col p-6">
//         <span className="text-[9px] font-bold tracking-[0.2em] text-[#EB5C29]">
//           {product.category}
//         </span>

//         <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-white">
//           {product.name}
//         </h3>

//         <p className="mt-3 text-[13px] leading-7 text-white/60">
//           {product.description}
//         </p>

//         {/* Highlights */}
//         <div className="mt-6 flex flex-col gap-3">
//           {product.highlights.map((item) => (
//             <div
//               key={item}
//               className="flex items-center gap-3 text-xs text-white/75"
//             >
//               <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#EB5C29] shadow-[0_0_10px_rgba(235,92,41,0.6)]" />
//               {item}
//             </div>
//           ))}
//         </div>

//         {/* Explore link */}
//         <a
//           href={`/products/${product.slug}`}
//           className="group/link mt-auto flex w-fit items-center gap-3 pt-8 text-sm font-semibold text-white transition-colors duration-300 hover:text-[#EB5C29]"
//         >
//           Explore More

//           <span className="text-lg text-[#EB5C29] transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1">
//             ↗
//           </span>
//         </a>
//       </div>
//     </article>
//   );
// }

// export default function ProductsSection() {
//   const sectionRef = useRef(null);
//   const particleRef = useRef(null);

//   const [activeProduct, setActiveProduct] = useState(-1);

//   const handlePointerMove = (event) => {
//     const section = sectionRef.current;
//     if (!section) return;

//     const rect = section.getBoundingClientRect();

//     particleRef.current?.setPointer(
//       event.clientX - rect.left,
//       event.clientY - rect.top
//     );
//   };

//   const activateProduct = (index, event) => {
//     setActiveProduct(index);

//     const section = sectionRef.current;
//     if (!section) return;

//     const sectionRect = section.getBoundingClientRect();
//     const cardRect = event.currentTarget.getBoundingClientRect();

//     const x =
//       cardRect.left +
//       cardRect.width / 2 -
//       sectionRect.left;

//     const y =
//       cardRect.top +
//       cardRect.height * 0.25 -
//       sectionRect.top;

//     particleRef.current?.setFocus(index, x, y);
//   };

//   const deactivateProduct = () => {
//     setActiveProduct(-1);
//     particleRef.current?.setFocus(-1);
//   };

//   return (
//     <section
//       ref={sectionRef}
//       id="products"
//       onPointerMove={handlePointerMove}
//       onPointerLeave={() => {
//         particleRef.current?.clearPointer();
//         deactivateProduct();
//       }}
//       className="relative isolate overflow-hidden bg-[#0B0B0D] px-5 pb-24 pt-12 text-white sm:px-8 sm:pt-16 lg:px-12 lg:pb-32 lg:pt-20"
//     >
//       {/* Phaser particle background */}
//       {/* <ProductsParticleField
//         ref={particleRef}
//         activeIndex={activeProduct}
//       /> */}

//       {/* Background glow */}
//       <div className="pointer-events-none absolute -right-64 top-1/4 z-0 h-[550px] w-[550px] rounded-full bg-[#EB5C29]/[0.07] blur-[140px]" />

//       <div className="relative z-10 mx-auto max-w-7xl">
//         {/* Heading */}
//         <div className="mb-12 max-w-3xl animate-[productsReveal_900ms_ease_both] lg:mb-16">
//           <div className="mb-5 flex items-center gap-3">
//             <span className="h-px w-10 bg-[#EB5C29]" />

//             <span className="text-xs font-semibold tracking-[0.35em] text-[#EB5C29]">
//               OUR PRODUCTS
//             </span>
//           </div>

//           <h2 className="text-4xl w-full font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
//             Software built
//             <span className="block text-white/40">
//               for real-world impact.
//             </span>
//           </h2>

//           <p className="mt-6 max-w-xl text-base leading-7 text-white/55">
//             Discover our technology products designed to simplify
//             operations, connect people and help organisations work smarter.
//           </p>
//         </div>

//         {/* Products grid */}
//         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           {products.map((product, index) => (
//             <div
//               key={product.id}
//               className="min-w-0 animate-[productsReveal_800ms_ease_both]"
//               style={{
//                 animationDelay: `${index * 120}ms`,
//               }}
//             >
//               <ProductCard
//                 product={product}
//                 onActivate={(event) => activateProduct(index, event)}
//                 onDeactivate={deactivateProduct}
//               />
//             </div>
//           ))}
//         </div>

//         {/* Bottom CTA */}
//         <div className="mt-14 flex flex-col items-start justify-between gap-7 border-t border-white/10 py-8 sm:flex-row sm:items-center lg:mt-20">
//           <div>
//             <span className="text-[9px] font-bold tracking-[0.25em] text-[#EB5C29]">
//               BUILT BY STACKENZO
//             </span>

//             <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
//               Technology for every kind of business.
//             </h3>
//           </div>

//           <a
//             href="/products"
//             className="group inline-flex shrink-0 items-center gap-6 rounded-full border border-[#EB5C29]/60 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#EB5C29] hover:bg-[#EB5C29] hover:shadow-[0_0_30px_rgba(235,92,41,0.2)]"
//           >
//             Explore All Products

//             <span className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
//               ↗
//             </span>
//           </a>
//         </div>
//       </div>

//       {/* Entrance animation */}
//       <style>{`
//         @keyframes productsReveal {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }

//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         @media (prefers-reduced-motion: reduce) {
//           .animate-\\[productsReveal_900ms_ease_both\\],
//           .animate-\\[productsReveal_800ms_ease_both\\] {
//             animation: none !important;
//             opacity: 1 !important;
//             transform: none !important;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }




// import { useRef, useState } from "react";
// import { MotionConfig, motion } from "motion/react";
// // import ProductsParticleField from "./ProductsParticleField";
// import eyevisionImage from "../assets/eyevisions.png";
// import hmsImage from "../assets/hmss.png";
// import smsImage from "../assets/smss.png";
// import hrmImage from "../assets/hrms.png";
// import billingImage from "../assets/billings.png";
// import {ArrowUpRight} from 'lucide-react'

// const products = [
//   {
//     id: "eyevision",
//     number: "01",
//     name: "Stackenzo EyeVision",
//     category: "AI & COMPUTER VISION",
//     description:
//       "Transform ordinary camera systems into intelligent monitoring solutions with real-time detection, visual analytics and actionable insights.",
//     highlights: ["AI-powered video analytics", "Real-time object detection", "Intelligent monitoring"],
//     slug: "eyevision",
//     accent: "EYE",
//     image: eyevisionImage,
//   },
//   {
//     id: "hms",
//     number: "02",
//     name: "Hospital Management System",
//     category: "HEALTHCARE TECHNOLOGY",
//     description:
//       "Manage hospital operations through one connected platform, covering patient registration, consultations, laboratory, pharmacy, billing and admissions.",
//     highlights: ["Patient management", "Clinical workflows", "Billing & administration"],
//     slug: "hms",
//     accent: "CARE",
//     image: hmsImage,
//   },
//   {
//     id: "sms",
//     number: "03",
//     name: "School Management System",
//     category: "EDUCATION TECHNOLOGY",
//     description:
//       "Bring school administration, student information, staff coordination, attendance and communication together in one platform.",
//     highlights: ["Student & staff management", "Attendance & timetables", "School communication"],
//     slug: "sms",
//     accent: "CAMPUS",
//     image: smsImage,
//   },
//   {
//     id: "hrm",
//     number: "04",
//     name: "Human Resource Management",
//     category: "WORKFORCE MANAGEMENT",
//     description:
//       "Simplify workforce operations with employee records, attendance tracking, shift scheduling, leave management and administrative tools.",
//     highlights: ["Employee management", "Attendance & shift tracking", "Leave & approvals"],
//     slug: "hrm",
//     accent: "PEOPLE",
//     image: hrmImage,
//   },
//   {
//     id: "billing",
//     number: "05",
//     name: "Billing Software",
//     category: "BUSINESS AUTOMATION",
//     description:
//       "Streamline everyday billing operations with organised invoices, transaction records and business-focused billing workflows.",
//     highlights: ["Invoice management", "Transaction records", "Billing workflows"],
//     slug: "billing",
//     accent: "BILL",
//     image: billingImage,
//   },
// ];

// const fadeUp = (delay = 0) => ({
//   initial: { opacity: 0, y: 30 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, amount: 0.2 },
//   transition: { duration: 0.8, delay, ease: "easeOut" },
// });

// function ProductCard({ product, onActivate, onDeactivate }) {
//   return (
//     <motion.article
//       tabIndex={0}
//       whileHover={{ y: -8 }}
//       transition={{ type: "spring", stiffness: 260, damping: 22 }}
//       onMouseEnter={onActivate}
//       onMouseLeave={onDeactivate}
//       onFocus={onActivate}
//       onBlur={(event) => {
//         if (!event.currentTarget.contains(event.relatedTarget)) {
//           onDeactivate();
//         }
//       }}
//       className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111113]/75 shadow-[0_10px_40px_rgba(0,0,0,0.15)] outline-none backdrop-blur-[3px] transition-colors duration-500 hover:border-[#EB5C29]/50 hover:bg-[#151517]/85 focus-visible:border-[#EB5C29]/60"
//     >
//       {/* Product image */}
//       <div className="relative h-48 overflow-hidden bg-[#171719] min-[420px]:h-56">
//         <img
//           src={product.image}
//           alt={`${product.name} product showcase`}
//           loading="lazy"
//           className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
//         />

//         <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-black/10 to-black/30" />

//         <div className="pointer-events-none absolute -bottom-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#EB5C29]/20 blur-[70px] transition-all duration-500 group-hover:bg-[#EB5C29]/40" />

//         <div
//           className="pointer-events-none absolute inset-0 opacity-20"
//           style={{
//             backgroundImage:
//               "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
//             backgroundSize: "28px 28px",
//           }}
//         />

//         <span className="absolute left-5 top-5 z-10 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[9px] font-semibold tracking-[0.2em] text-white/80 backdrop-blur-md">
//           PRODUCT / {product.number}
//         </span>

//         <span className="absolute bottom-5 right-5 z-10 text-[11px] font-bold tracking-[0.25em] text-white/70 drop-shadow-lg">
//           {product.accent}
//         </span>

//         <div className="absolute bottom-4 left-5 z-10 text-[8px] tracking-[0.18em] text-white/60">
//           STACKENZO / TECHNOLOGY
//         </div>
//       </div>

//       {/* Product information */}
//       <div className="relative flex flex-1 flex-col p-5 sm:p-6">
//         <span className="text-[9px] font-bold tracking-[0.2em] text-[#EB5C29]">
//           {product.category}
//         </span>

//         <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-white">
//           {product.name}
//         </h3>

//         <p className="mt-3 text-[13px] leading-7 text-white/60">
//           {product.description}
//         </p>

//         <div className="mt-6 flex flex-col gap-3">
//           {product.highlights.map((item, i) => (
//             <motion.div
//               key={item}
//               initial={{ opacity: 0, x: -12 }}
//               whileInView={{ opacity: 1, x: 0 }}
//               viewport={{ once: true }}
//               transition={{ delay: 0.3 + i * 0.1 }}
//               className="flex items-center gap-3 text-xs text-white/75"
//             >
//               <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#EB5C29] shadow-[0_0_10px_rgba(235,92,41,0.6)]" />
//               {item}
//             </motion.div>
//           ))}
//         </div>

//         <a
//           href={`/products/${product.slug}`}
//           className="group/link mt-auto flex w-fit items-center gap-3 pt-8 text-sm font-semibold text-white transition-colors duration-300 hover:text-[#EB5C29]"
//         >
//           Explore More
//           <span className="text-lg text-[#EB5C29] transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1">
//             <ArrowUpRight size={22} />
//           </span>
//         </a>
//       </div>
//     </motion.article>
//   );
// }

// export default function ProductsSection() {
//   const sectionRef = useRef(null);
//   const particleRef = useRef(null);

//   const [activeProduct, setActiveProduct] = useState(-1);

//   const handlePointerMove = (event) => {
//     const section = sectionRef.current;
//     if (!section) return;

//     const rect = section.getBoundingClientRect();

//     particleRef.current?.setPointer(event.clientX - rect.left, event.clientY - rect.top);
//   };

//   const activateProduct = (index, event) => {
//     setActiveProduct(index);

//     const section = sectionRef.current;
//     if (!section) return;

//     const sectionRect = section.getBoundingClientRect();
//     const cardRect = event.currentTarget.getBoundingClientRect();

//     const x = cardRect.left + cardRect.width / 2 - sectionRect.left;
//     const y = cardRect.top + cardRect.height * 0.25 - sectionRect.top;

//     particleRef.current?.setFocus(index, x, y);
//   };

//   const deactivateProduct = () => {
//     setActiveProduct(-1);
//     particleRef.current?.setFocus(-1);
//   };

//   return (
//     <MotionConfig reducedMotion="user">
//       <section
//         ref={sectionRef}
//         id="products"
//         onPointerMove={handlePointerMove}
//         onPointerLeave={() => {
//           particleRef.current?.clearPointer();
//           deactivateProduct();
//         }}
//         className="relative isolate overflow-hidden bg-[#0B0B0D] px-5 pb-24 pt-12 text-white sm:px-8 sm:pt-16 lg:px-12 lg:pb-32 lg:pt-20"
//       >
//         {/* Phaser particle background */}
//         {/* <ProductsParticleField
//           ref={particleRef}
//           activeIndex={activeProduct}
//         /> */}

//         {/* Background glow */}
//         <motion.div
//           animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.12, 1] }}
//           transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
//           className="pointer-events-none absolute -right-64 top-1/4 z-0 h-[550px] w-[550px] rounded-full bg-[#EB5C29]/[0.07] blur-[140px]"
//         />

//         <div className="relative z-10 mx-auto max-w-7xl">
//           {/* Heading */}
//           <motion.div {...fadeUp()} className="mb-12 max-w-3xl lg:mb-16">
//             <div className="mb-5 flex items-center gap-3">
//               <span className="h-px w-10 bg-[#EB5C29]" />
//               <span className="text-xs font-semibold tracking-[0.35em] text-[#EB5C29]">
//                 OUR PRODUCTS
//               </span>
//             </div>

//             <h2 className="w-full text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
//               Software built
//               <span className="block text-white/40">for real-world impact.</span>
//             </h2>

//             <p className="mt-6 max-w-xl text-base leading-7 text-white/55">
//               Discover our technology products designed to simplify
//               operations, connect people and help organisations work smarter.
//             </p>
//           </motion.div>

//           {/* Products: flex layout, 1 / 2 / 3 per row */}
//           <div className="flex flex-wrap gap-6">
//             {products.map((product, index) => (
//               <motion.div
//                 key={product.id}
//                 {...fadeUp((index % 3) * 0.12)}
//                 className="w-full min-w-0 sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
//               >
//                 <ProductCard
//                   product={product}
//                   onActivate={(event) => activateProduct(index, event)}
//                   onDeactivate={deactivateProduct}
//                 />
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </MotionConfig>
//   );
// }




import { useRef, useState } from "react";
import { MotionConfig, motion } from "motion/react";
// import ProductsParticleField from "./ProductsParticleField";

import eyevisionImage from "../assets/eyevisions.png";
import hmsImage from "../assets/hmss.png";
import smsImage from "../assets/smss.png";
import hrmImage from "../assets/hrms.png";
import billingImage from "../assets/billings.png";

import { ArrowUpRight } from "lucide-react";

const products = [
  {
    id: "eyevision",
    number: "01",
    name: "Stackenzo EyeVision",
    category: "AI & COMPUTER VISION",
    description:
      "Transform ordinary camera systems into intelligent monitoring solutions with real-time detection, visual analytics and actionable insights.",
    highlights: [
      "AI-powered video analytics",
      "Real-time object detection",
      "Intelligent monitoring",
    ],
    slug: "eyevision",
    accent: "EYE",
    image: eyevisionImage,
  },
  {
    id: "hms",
    number: "02",
    name: "Hospital Management System",
    category: "HEALTHCARE TECHNOLOGY",
    description:
      "Manage hospital operations through one connected platform, covering patient registration, consultations, laboratory, pharmacy, billing and admissions.",
    highlights: [
      "Patient management",
      "Clinical workflows",
      "Billing & administration",
    ],
    slug: "hms",
    accent: "CARE",
    image: hmsImage,
  },
  {
    id: "sms",
    number: "03",
    name: "School Management System",
    category: "EDUCATION TECHNOLOGY",
    description:
      "Bring school administration, student information, staff coordination, attendance and communication together in one platform.",
    highlights: [
      "Student & staff management",
      "Attendance & timetables",
      "School communication",
    ],
    slug: "sms",
    accent: "CAMPUS",
    image: smsImage,
  },
  {
    id: "hrm",
    number: "04",
    name: "Human Resource Management",
    category: "WORKFORCE MANAGEMENT",
    description:
      "Simplify workforce operations with employee records, attendance tracking, shift scheduling, leave management and administrative tools.",
    highlights: [
      "Employee management",
      "Attendance & shift tracking",
      "Leave & approvals",
    ],
    slug: "hrm",
    accent: "PEOPLE",
    image: hrmImage,
  },
  {
    id: "billing",
    number: "05",
    name: "Billing Software",
    category: "BUSINESS AUTOMATION",
    description:
      "Streamline everyday billing operations with organised invoices, transaction records and business-focused billing workflows.",
    highlights: [
      "Invoice management",
      "Transaction records",
      "Billing workflows",
    ],
    slug: "billing",
    accent: "BILL",
    image: billingImage,
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: {
    duration: 0.8,
    delay,
    ease: "easeOut",
  },
});

function ProductCard({ product, onActivate, onDeactivate }) {
  return (
    // <motion.article
    //   tabIndex={0}
    //   whileHover={{ y: -8 }}
    //   transition={{
    //     type: "spring",
    //     stiffness: 260,
    //     damping: 22,
    //   }}
    //   onMouseEnter={onActivate}
    //   onMouseLeave={onDeactivate}
    //   onFocus={onActivate}
    //   onBlur={(event) => {
    //     if (!event.currentTarget.contains(event.relatedTarget)) {
    //       onDeactivate();
    //     }
    //   }}
    //   className="
    //             group relative flex h-full flex-col
    //             overflow-hidden rounded-xl

    //             min-[580px]:rounded-2xl

    //             border border-white/[0.08]
    //             bg-[#111113]/75

    //             shadow-[0_10px_40px_rgba(0,0,0,0.15)]

    //             outline-none backdrop-blur-[3px]
    //             transition-colors duration-500

    //             hover:border-[#EB5C29]/50
    //             hover:bg-[#151517]/85

    //             focus-visible:border-[#EB5C29]/60
    //         "
    // >
    //   {/* Product image */}
    //   <div
    //     className="
    //                 relative h-40 overflow-hidden
    //                 bg-[#171719]

    //                 min-[360px]:h-44
    //                 min-[390px]:h-48
    //                 min-[430px]:h-48
    //                 min-[480px]:h-52
    //                 min-[580px]:h-52
    //                 min-[768px]:h-52
    //                 min-[992px]:h-48
    //                 min-[1050px]:h-48
    //                 min-[1130px]:h-52
    //                 min-[1200px]:h-52
    //                 min-[1280px]:h-56
    //                 min-[1400px]:h-60
    //             "
    //   >
    //     <img
    //       src={product.image}
    //       alt={`${product.name} product showcase`}
    //       loading="lazy"
    //       className="
    //                     h-full w-full object-cover object-center
    //                     transition-transform duration-700 ease-out
    //                     group-hover:scale-110
    //                 "
    //     />

    //     <div className="
    //                 pointer-events-none absolute inset-0
    //                 bg-gradient-to-t
    //                 from-[#0B0B0D] via-black/10 to-black/30
    //             " />

    //     <div className="
    //                 pointer-events-none absolute -bottom-16
    //                 left-1/2 h-40 w-40 -translate-x-1/2
    //                 rounded-full bg-[#EB5C29]/20
    //                 blur-[70px]
    //                 transition-all duration-500
    //                 group-hover:bg-[#EB5C29]/40
    //             " />

    //     <div
    //       className="pointer-events-none absolute inset-0 opacity-20"
    //       style={{
    //         backgroundImage:
    //           "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
    //         backgroundSize: "28px 28px",
    //       }}
    //     />

    //     <span className="
    //                 absolute left-3 top-3 z-10
    //                 rounded-full border border-white/15
    //                 bg-black/40 px-2.5 py-1
    //                 text-[8px] font-semibold
    //                 tracking-[0.15em] text-white/80
    //                 backdrop-blur-md

    //                 min-[390px]:left-4 min-[390px]:top-4
    //                 min-[480px]:px-3 min-[480px]:py-1.5
    //                 min-[580px]:text-[9px]
    //                 min-[768px]:left-5 min-[768px]:top-5
    //                 min-[768px]:tracking-[0.2em]
    //             ">
    //       PRODUCT / {product.number}
    //     </span>

    //     <span className="
    //                 absolute bottom-3 right-3 z-10
    //                 text-[9px] font-bold
    //                 tracking-[0.2em] text-white/70
    //                 drop-shadow-lg

    //                 min-[390px]:bottom-4 min-[390px]:right-4
    //                 min-[480px]:text-[10px]
    //                 min-[768px]:bottom-5 min-[768px]:right-5
    //                 min-[768px]:text-[11px]
    //                 min-[768px]:tracking-[0.25em]
    //             ">
    //       {product.accent}
    //     </span>

    //     <div className="
    //                 absolute bottom-3 left-3 z-10
    //                 text-[7px] tracking-[0.12em]
    //                 text-white/60

    //                 min-[390px]:bottom-4 min-[390px]:left-4
    //                 min-[480px]:text-[8px]
    //                 min-[768px]:bottom-4 min-[768px]:left-5
    //                 min-[768px]:tracking-[0.18em]
    //             ">
    //       STACKENZO / TECHNOLOGY
    //     </div>
    //   </div>

    //   {/* Product information */}
    //   <div className="
    //             relative flex flex-1 flex-col

    //             p-3
    //             min-[360px]:p-3.5
    //             min-[390px]:p-4
    //             min-[430px]:p-4
    //             min-[480px]:p-4
    //             min-[580px]:p-5
    //             min-[768px]:p-5
    //             min-[992px]:p-4
    //             min-[1050px]:p-4
    //             min-[1130px]:p-4
    //             min-[1200px]:p-5
    //             min-[1280px]:p-5
    //             min-[1400px]:p-6
    //         ">
    //     {/* Category */}
    //     <span className="
    //                 text-[8px] font-bold
    //                 tracking-[0.15em] text-[#EB5C29]

    //                 min-[390px]:text-[9px]
    //                 min-[480px]:text-[9px]
    //                 min-[768px]:text-[10px]
    //                 min-[1200px]:text-[9px]
    //                 min-[1400px]:text-[10px]
    //             ">
    //       {product.category}
    //     </span>

    //     {/* Product title */}
    //     <h3 className="
    //                 mt-2.5 font-semibold
    //                 leading-snug tracking-tight text-white

    //                 text-base
    //                 min-[360px]:text-[17px]
    //                 min-[390px]:text-lg
    //                 min-[430px]:text-lg
    //                 min-[480px]:text-lg
    //                 min-[580px]:text-xl
    //                 min-[768px]:text-xl
    //                 min-[992px]:text-lg
    //                 min-[1050px]:text-lg
    //                 min-[1130px]:text-lg
    //                 min-[1200px]:text-lg
    //                 min-[1280px]:text-xl
    //                 min-[1400px]:text-xl

    //                 min-[480px]:mt-3
    //                 min-[768px]:mt-4
    //             ">
    //       {product.name}
    //     </h3>

    //     {/* Description */}
    //     <p className="
    //                 mt-2.5 text-[11px]
    //                 leading-5 text-white/60

    //                 min-[390px]:text-xs
    //                 min-[430px]:text-xs
    //                 min-[480px]:text-xs
    //                 min-[580px]:text-[13px]
    //                 min-[768px]:text-[13px]
    //                 min-[992px]:text-xs
    //                 min-[1050px]:text-xs
    //                 min-[1130px]:text-xs
    //                 min-[1200px]:text-[13px]
    //                 min-[1280px]:text-[13px]
    //                 min-[1400px]:text-[13px]

    //                 min-[768px]:mt-3
    //                 min-[768px]:leading-6
    //                 min-[1200px]:leading-7
    //             ">
    //       {product.description}
    //     </p>

    //     {/* Highlights */}
    //     <div className="
    //                 mt-4 flex flex-col gap-2

    //                 min-[480px]:mt-5
    //                 min-[580px]:gap-2.5
    //                 min-[768px]:mt-5
    //                 min-[992px]:mt-4
    //                 min-[1200px]:mt-5
    //                 min-[1400px]:mt-6

    //                 min-[768px]:gap-3
    //             ">
    //       {product.highlights.map((item, i) => (
    //         <motion.div
    //           key={item}
    //           initial={{
    //             opacity: 0,
    //             x: -12,
    //           }}
    //           whileInView={{
    //             opacity: 1,
    //             x: 0,
    //           }}
    //           viewport={{ once: true }}
    //           transition={{
    //             delay: 0.3 + i * 0.1,
    //           }}
    //           className="
    //                             flex items-center gap-2
    //                             text-[10px] text-white/75

    //                             min-[390px]:text-[11px]
    //                             min-[480px]:text-xs
    //                             min-[580px]:gap-3
    //                             min-[768px]:text-xs
    //                             min-[992px]:text-[11px]
    //                             min-[1200px]:text-xs
    //                         "
    //         >
    //           <span className="
    //                             h-1.5 w-1.5 shrink-0
    //                             rounded-full bg-[#EB5C29]
    //                             shadow-[0_0_10px_rgba(235,92,41,0.6)]
    //                         " />
    //           {item}
    //         </motion.div>
    //       ))}
    //     </div>

    //     {/* Explore More */}
    //     <a
    //       href={`/products/${product.slug}`}
    //       className="
    //                     group/link mt-auto flex w-fit
    //                     items-center gap-2 pt-5

    //                     text-xs font-semibold text-white

    //                     min-[480px]:pt-6
    //                     min-[580px]:gap-3
    //                     min-[768px]:pt-7
    //                     min-[992px]:pt-6
    //                     min-[1200px]:pt-7
    //                     min-[1400px]:pt-8

    //                     min-[580px]:text-sm

    //                     transition-colors duration-300
    //                     hover:text-[#EB5C29]
    //                 "
    //     >
    //       Explore More

    //       <span className="
    //                     text-lg text-[#EB5C29]
    //                     transition-transform duration-300
    //                     group-hover/link:translate-x-1
    //                     group-hover/link:-translate-y-1

    //                     min-[480px]:text-xl
    //                 ">
    //         <ArrowUpRight size={22} />
    //       </span>
    //     </a>
    //   </div>
    // </motion.article>


    <motion.article
      tabIndex={0}
      whileHover={{ y: -8 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 22,
      }}
      onMouseEnter={onActivate}
      onMouseLeave={onDeactivate}
      onFocus={onActivate}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          onDeactivate();
        }
      }}
      className="
    group relative flex h-full flex-col
    overflow-hidden rounded-lg
    min-[390px]:rounded-xl
    min-[580px]:rounded-2xl

    border border-white/[0.08]
    bg-[#111113]/75
    shadow-[0_10px_40px_rgba(0,0,0,0.15)]

    outline-none backdrop-blur-[3px]
    transition-colors duration-500

    hover:border-[#EB5C29]/50
    hover:bg-[#151517]/85
    focus-visible:border-[#EB5C29]/60
  "
    >
      {/* Product image */}
      <div
        className="
      relative h-36 overflow-hidden bg-[#171719]

      min-[360px]:h-40
      min-[390px]:h-42
      min-[430px]:h-44
      min-[480px]:h-48
      min-[580px]:h-48
      min-[768px]:h-48
      min-[992px]:h-44
      min-[1050px]:h-44
      min-[1130px]:h-48
      min-[1200px]:h-48
      min-[1280px]:h-52
      min-[1400px]:h-56
    "
      >
        <img
          src={product.image}
          alt={`${product.name} product showcase`}
          loading="lazy"
          className="
        h-full w-full object-cover object-center
        transition-transform duration-700 ease-out
        group-hover:scale-110
      "
        />

        <div className="
      pointer-events-none absolute inset-0
      bg-gradient-to-t from-[#0B0B0D] via-black/10 to-black/30
    " />

        <div className="
      pointer-events-none absolute -bottom-12
      left-1/2 h-28 w-28 -translate-x-1/2
      rounded-full bg-[#EB5C29]/20
      blur-[60px]
      transition-all duration-500
      group-hover:bg-[#EB5C29]/40

      min-[580px]:h-36 min-[580px]:w-36
      min-[992px]:h-32 min-[992px]:w-32
      min-[1400px]:h-40 min-[1400px]:w-40
    " />

        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Product badge */}
        <span className="
      absolute left-2 top-2 z-10
      rounded-full border border-white/15
      bg-black/40 px-2 py-1
      text-[7px] font-semibold
      tracking-[0.1em] text-white/80
      backdrop-blur-md

      min-[360px]:left-2.5 min-[360px]:top-2.5
      min-[390px]:text-[8px]
      min-[430px]:left-3 min-[430px]:top-3
      min-[480px]:px-2.5
      min-[580px]:text-[9px]
      min-[768px]:left-4 min-[768px]:top-4
      min-[992px]:left-3 min-[992px]:top-3
      min-[1200px]:left-4 min-[1200px]:top-4
      min-[1280px]:px-3
      min-[1400px]:text-[10px]
    ">
          PRODUCT / {product.number}
        </span>

        {/* Accent */}
        <span className="
      absolute bottom-2 right-2 z-10
      text-[8px] font-bold
      tracking-[0.12em] text-white/70
      drop-shadow-lg

      min-[360px]:text-[8px]
      min-[390px]:bottom-3 min-[390px]:right-3
      min-[430px]:text-[9px]
      min-[480px]:text-[9px]
      min-[580px]:text-[10px]
      min-[768px]:bottom-4 min-[768px]:right-4
      min-[992px]:bottom-3 min-[992px]:right-3
      min-[1200px]:bottom-4 min-[1200px]:right-4
      min-[1280px]:text-[11px]
      min-[1400px]:text-xs
    ">
          {product.accent}
        </span>

        {/* Image footer */}
        <div className="
      absolute bottom-2 left-2 z-10
      text-[6px] tracking-[0.08em]
      text-white/60

      min-[360px]:text-[7px]
      min-[390px]:bottom-3 min-[390px]:left-3
      min-[430px]:text-[7px]
      min-[480px]:text-[8px]
      min-[580px]:tracking-[0.12em]
      min-[768px]:bottom-4 min-[768px]:left-4
      min-[992px]:bottom-3 min-[992px]:left-3
      min-[1200px]:bottom-4 min-[1200px]:left-4
      min-[1400px]:text-[9px]
    ">
          STACKENZO / TECHNOLOGY
        </div>
      </div>

      {/* Product information */}
      <div className="
    relative flex flex-1 flex-col

    p-2.5
    min-[360px]:p-3
    min-[390px]:p-3
    min-[430px]:p-3.5
    min-[480px]:p-3.5
    min-[580px]:p-4
    min-[768px]:p-4
    min-[992px]:p-3.5
    min-[1050px]:p-3.5
    min-[1130px]:p-4
    min-[1200px]:p-4
    min-[1280px]:p-5
    min-[1400px]:p-6
  ">

        {/* Category */}
        <span className="
      text-[7px] font-bold
      tracking-[0.12em] text-[#EB5C29]

      min-[360px]:text-[8px]
      min-[390px]:text-[8px]
      min-[430px]:text-[9px]
      min-[480px]:text-[9px]
      min-[580px]:text-[9px]
      min-[768px]:text-[10px]
      min-[992px]:text-[9px]
      min-[1050px]:text-[9px]
      min-[1130px]:text-[9px]
      min-[1200px]:text-[10px]
      min-[1280px]:text-[10px]
      min-[1400px]:text-[11px]
    ">
          {product.category}
        </span>

        {/* Product title */}
        <h3 className="
      mt-2 font-semibold
      leading-snug tracking-tight text-white

      text-[13px]
      min-[360px]:text-sm
      min-[390px]:text-[15px]
      min-[430px]:text-base
      min-[480px]:text-base
      min-[580px]:text-lg
      min-[768px]:text-lg
      min-[992px]:text-base
      min-[1050px]:text-base
      min-[1130px]:text-[17px]
      min-[1200px]:text-lg
      min-[1280px]:text-lg
      min-[1400px]:text-xl

      min-[480px]:mt-2.5
      min-[768px]:mt-3
      min-[1200px]:mt-3.5
    ">
          {product.name}
        </h3>

        {/* Description */}
        <p className="
      mt-2 text-[9px]
      leading-[1.65] text-white/60

      min-[360px]:text-[10px]
      min-[390px]:text-[10px]
      min-[430px]:text-[11px]
      min-[480px]:text-[11px]
      min-[580px]:text-xs
      min-[768px]:text-xs
      min-[992px]:text-[11px]
      min-[1050px]:text-[11px]
      min-[1130px]:text-[11px]
      min-[1200px]:text-xs
      min-[1280px]:text-[13px]
      min-[1400px]:text-sm

      min-[768px]:mt-2.5
      min-[768px]:leading-[1.7]
      min-[1200px]:mt-3
      min-[1400px]:leading-6
    ">
          {product.description}
        </p>

        {/* Highlights */}
        <div className="
      mt-3 flex flex-col gap-1.5

      min-[360px]:mt-3
      min-[390px]:gap-2
      min-[430px]:mt-3.5
      min-[480px]:mt-4
      min-[580px]:gap-2.5
      min-[768px]:mt-4
      min-[992px]:mt-3.5
      min-[1050px]:mt-3.5
      min-[1130px]:mt-4
      min-[1200px]:mt-4
      min-[1280px]:mt-5
      min-[1400px]:mt-6

      min-[768px]:gap-2.5
      min-[1200px]:gap-3
    ">
          {product.highlights.map((item, i) => (
            <motion.div
              key={item}
              initial={{
                opacity: 0,
                x: -12,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: 0.3 + i * 0.1,
              }}
              className="
            flex items-center gap-1.5
            text-[8px] text-white/75

            min-[360px]:text-[9px]
            min-[390px]:text-[9px]
            min-[430px]:text-[10px]
            min-[480px]:text-[10px]
            min-[580px]:gap-2 min-[580px]:text-[11px]
            min-[768px]:text-xs
            min-[992px]:text-[10px]
            min-[1050px]:text-[10px]
            min-[1130px]:text-[11px]
            min-[1200px]:text-[11px]
            min-[1280px]:text-xs
            min-[1400px]:text-[13px]

            min-[768px]:gap-2.5
            min-[1200px]:gap-3
          "
            >
              <span className="
            h-1 w-1 shrink-0
            rounded-full bg-[#EB5C29]
            shadow-[0_0_10px_rgba(235,92,41,0.6)]

            min-[480px]:h-1.5 min-[480px]:w-1.5
          " />
              {item}
            </motion.div>
          ))}
        </div>

        {/* Explore More */}
        <a
          href={`/products/${product.slug}`}
          className="
        group/link mt-auto flex w-fit
        items-center gap-1.5 pt-4

        text-[10px] font-semibold text-white

        min-[360px]:text-[10px]
        min-[390px]:text-[11px]
        min-[430px]:text-[11px]
        min-[480px]:pt-5 min-[480px]:text-xs
        min-[580px]:gap-2
        min-[768px]:pt-5 min-[768px]:text-xs
        min-[992px]:pt-4 min-[992px]:text-[11px]
        min-[1050px]:text-[11px]
        min-[1130px]:text-xs
        min-[1200px]:pt-5
        min-[1280px]:text-[13px]
        min-[1400px]:pt-6 min-[1400px]:text-sm

        transition-colors duration-300
        hover:text-[#EB5C29]
      "
        >
          Explore More

          <span className="
        text-base text-[#EB5C29]
        transition-transform duration-300
        group-hover/link:translate-x-1
        group-hover/link:-translate-y-1

        min-[480px]:text-lg
        min-[768px]:text-xl
        min-[992px]:text-lg
        min-[1200px]:text-xl
        min-[1400px]:text-2xl
      ">
            <ArrowUpRight
              size={22}
              className="
            h-3.5 w-3.5
            min-[390px]:h-4 min-[390px]:w-4
            min-[480px]:h-4 min-[480px]:w-4
            min-[768px]:h-5 min-[768px]:w-5
            min-[1200px]:h-5 min-[1200px]:w-5
            min-[1400px]:h-[22px] min-[1400px]:w-[22px]
          "
            />
          </span>
        </a>

      </div>
    </motion.article>

  );
}

export default function ProductsSection() {
  const sectionRef = useRef(null);
  const particleRef = useRef(null);

  const [activeProduct, setActiveProduct] = useState(-1);

  const handlePointerMove = (event) => {
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();

    particleRef.current?.setPointer(
      event.clientX - rect.left,
      event.clientY - rect.top
    );
  };

  const activateProduct = (index, event) => {
    setActiveProduct(index);

    const section = sectionRef.current;
    if (!section) return;

    const sectionRect = section.getBoundingClientRect();
    const cardRect = event.currentTarget.getBoundingClientRect();

    const x =
      cardRect.left + cardRect.width / 2 - sectionRect.left;

    const y =
      cardRect.top + cardRect.height * 0.25 - sectionRect.top;

    particleRef.current?.setFocus(index, x, y);
  };

  const deactivateProduct = () => {
    setActiveProduct(-1);
    particleRef.current?.setFocus(-1);
  };

  return (
    // <MotionConfig reducedMotion="user">
    //   <section
    //     ref={sectionRef}
    //     id="products"
    //     onPointerMove={handlePointerMove}
    //     onPointerLeave={() => {
    //       particleRef.current?.clearPointer();
    //       deactivateProduct();
    //     }}
    //     className="
    //                 relative isolate overflow-hidden
    //                 bg-[#0B0B0D] text-white

    //                 px-3 pt-10 pb-16

    //                 min-[360px]:px-4
    //                 min-[390px]:px-4
    //                 min-[430px]:px-5
    //                 min-[480px]:px-6
    //                 min-[580px]:px-7
    //                 min-[768px]:px-8
    //                 min-[992px]:px-8
    //                 min-[1050px]:px-9
    //                 min-[1130px]:px-10
    //                 min-[1200px]:px-10
    //                 min-[1280px]:px-11
    //                 min-[1400px]:px-12

    //                 min-[480px]:pt-14
    //                 min-[768px]:pt-16
    //                 min-[992px]:pt-16
    //                 min-[1200px]:pt-20

    //                 min-[768px]:pb-24
    //                 min-[1200px]:pb-32
    //             "
    //   >
    //     {/* Phaser particle background */}
    //     {/* <ProductsParticleField
    //                 ref={particleRef}
    //                 activeIndex={activeProduct}
    //             /> */}

    //     {/* Background glow */}
    //     <motion.div
    //       animate={{
    //         opacity: [0.6, 1, 0.6],
    //         scale: [1, 1.12, 1],
    //       }}
    //       transition={{
    //         duration: 8,
    //         repeat: Infinity,
    //         ease: "easeInOut",
    //       }}
    //       className="
    //                     pointer-events-none absolute
    //                     -right-64 top-1/4 z-0

    //                     h-[300px] w-[300px]
    //                     min-[480px]:h-[400px]
    //                     min-[480px]:w-[400px]
    //                     min-[768px]:h-[450px]
    //                     min-[768px]:w-[450px]
    //                     min-[1200px]:h-[550px]
    //                     min-[1200px]:w-[550px]

    //                     rounded-full bg-[#EB5C29]/[0.07]
    //                     blur-[100px]
    //                     min-[768px]:blur-[120px]
    //                     min-[1200px]:blur-[140px]
    //                 "
    //     />

    //     <div className="
    //                 relative z-10 mx-auto
    //                 max-w-7xl
    //             ">
    //       {/* Heading */}
    //       <motion.div
    //         {...fadeUp()}
    //         className="
    //                         mb-8 max-w-3xl

    //                         min-[480px]:mb-10
    //                         min-[768px]:mb-12
    //                         min-[992px]:mb-14
    //                         min-[1200px]:mb-16
    //                     "
    //       >
    //         <div className="
    //                         mb-4 flex items-center gap-3
    //                         min-[768px]:mb-5
    //                     ">
    //           <span className="
    //                             h-px w-7 bg-[#EB5C29]
    //                             min-[480px]:w-10
    //                         " />

    //           <span className="
    //                             text-[10px] font-semibold
    //                             tracking-[0.25em]
    //                             text-[#EB5C29]

    //                             min-[480px]:text-xs
    //                             min-[480px]:tracking-[0.35em]
    //                         ">
    //             OUR PRODUCTS
    //           </span>
    //         </div>

    //         <h2 className="
    //                         w-full font-bold
    //                         leading-tight tracking-tight

    //                         text-3xl
    //                         min-[360px]:text-3xl
    //                         min-[390px]:text-4xl
    //                         min-[430px]:text-4xl
    //                         min-[480px]:text-4xl
    //                         min-[580px]:text-5xl
    //                         min-[768px]:text-5xl
    //                         min-[992px]:text-5xl
    //                         min-[1050px]:text-5xl
    //                         min-[1130px]:text-5xl
    //                         min-[1200px]:text-6xl
    //                         min-[1280px]:text-6xl
    //                         min-[1400px]:text-7xl
    //                     ">
    //           Software built

    //           <span className="block text-white/40">
    //             for real-world impact.
    //           </span>
    //         </h2>

    //         <p className="
    //                         mt-4 max-w-xl
    //                         text-xs leading-6 text-white/55

    //                         min-[390px]:text-[13px]
    //                         min-[480px]:text-sm
    //                         min-[580px]:text-sm
    //                         min-[768px]:mt-5
    //                         min-[768px]:text-base
    //                         min-[1200px]:mt-6
    //                         min-[1200px]:leading-7
    //                     ">
    //           Discover our technology products designed to simplify
    //           operations, connect people and help organisations work smarter.
    //         </p>
    //       </motion.div>

    //       {/* Products: responsive flex layout */}
    //       <div className="
    //                     flex flex-wrap gap-4

    //                     min-[480px]:gap-5
    //                     min-[768px]:gap-6
    //                 ">
    //         {products.map((product, index) => (
    //           <motion.div
    //             key={product.id}
    //             {...fadeUp((index % 3) * 0.12)}
    //             className="
    //                                 w-full min-w-0

    //                                 min-[320px]:w-full
    //                                 min-[360px]:w-full
    //                                 min-[390px]:w-full
    //                                 min-[430px]:w-full
    //                                 min-[480px]:w-full
    //                                 min-[580px]:w-full

    //                                 min-[768px]:w-[calc((100%-1.5rem)/2)]
    //                                 min-[992px]:w-[calc((100%-1.5rem)/2)]

    //                                 min-[1050px]:w-[calc((100%-3rem)/3)]
    //                                 min-[1130px]:w-[calc((100%-3rem)/3)]
    //                                 min-[1200px]:w-[calc((100%-3rem)/3)]
    //                                 min-[1280px]:w-[calc((100%-3rem)/3)]
    //                                 min-[1400px]:w-[calc((100%-3rem)/3)]
    //                             "
    //           >
    //             <ProductCard
    //               product={product}
    //               onActivate={(event) =>
    //                 activateProduct(index, event)
    //               }
    //               onDeactivate={deactivateProduct}
    //             />
    //           </motion.div>
    //         ))}
    //       </div>
    //     </div>
    //   </section>
    // </MotionConfig>



    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="products"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => {
          particleRef.current?.clearPointer();
          deactivateProduct();
        }}
        className="
      relative isolate overflow-hidden
      bg-[#0B0B0D] text-white

      px-3 pt-9 pb-14

      min-[320px]:px-3
      min-[360px]:px-3.5 min-[360px]:pt-10 min-[360px]:pb-15
      min-[390px]:px-4 min-[390px]:pt-11
      min-[430px]:px-4 min-[430px]:pt-12
      min-[480px]:px-5 min-[480px]:pt-13 min-[480px]:pb-16
      min-[580px]:px-6 min-[580px]:pt-14 min-[580px]:pb-18
      min-[768px]:px-7 min-[768px]:pt-16 min-[768px]:pb-20
      min-[992px]:px-6 min-[992px]:pt-16 min-[992px]:pb-22
      min-[1050px]:px-7 min-[1050px]:pt-17
      min-[1130px]:px-8 min-[1130px]:pt-18
      min-[1200px]:px-9 min-[1200px]:pt-20 min-[1200px]:pb-28
      min-[1280px]:px-20 min-[1280px]:pt-22
      min-[1400px]:px-12 min-[1400px]:pt-24 min-[1400px]:pb-32
    "
      >

        {/* Phaser particle background */}
        {/* <ProductsParticleField ref={particleRef} activeIndex={activeProduct} /> */}

        {/* Background glow */}
        <motion.div
          animate={{
            opacity: [0.6, 1, 0.6],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
        pointer-events-none absolute
        -right-40 top-1/4 z-0

        h-[200px] w-[200px]
        min-[360px]:h-[220px] min-[360px]:w-[220px]
        min-[390px]:h-[240px] min-[390px]:w-[240px]
        min-[430px]:h-[260px] min-[430px]:w-[260px]
        min-[480px]:h-[300px] min-[480px]:w-[300px]
        min-[580px]:h-[350px] min-[580px]:w-[350px]
        min-[768px]:h-[400px] min-[768px]:w-[400px]
        min-[992px]:h-[420px] min-[992px]:w-[420px]
        min-[1050px]:h-[440px] min-[1050px]:w-[440px]
        min-[1130px]:h-[460px] min-[1130px]:w-[460px]
        min-[1200px]:h-[480px] min-[1200px]:w-[480px]
        min-[1280px]:h-[500px] min-[1280px]:w-[500px]
        min-[1400px]:h-[550px] min-[1400px]:w-[550px]

        rounded-full bg-[#EB5C29]/[0.07]
        blur-[80px]
        min-[580px]:blur-[90px]
        min-[768px]:blur-[100px]
        min-[1200px]:blur-[120px]
        min-[1400px]:blur-[140px]
      "
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl">

          {/* Heading */}
          <motion.div
            {...fadeUp()}
            className="
          mb-7 w-full max-w-3xl

          min-[360px]:mb-8
          min-[390px]:mb-8
          min-[430px]:mb-9
          min-[480px]:mb-9
          min-[580px]:mb-10
          min-[768px]:mb-11
          min-[992px]:mb-12
          min-[1050px]:mb-12
          min-[1130px]:mb-13
          min-[1200px]:mb-14
          min-[1280px]:mb-15
          min-[1400px]:mb-16
        "
          >

            {/* Label */}
            <div className="
          mb-3 flex items-center gap-2

          min-[390px]:mb-3.5
          min-[430px]:gap-2.5
          min-[480px]:mb-4
          min-[580px]:gap-3
          min-[768px]:mb-5
          min-[992px]:mb-4
          min-[1200px]:mb-5
        ">
              <span className="
            h-px w-6 bg-[#EB5C29]
            min-[360px]:w-7
            min-[430px]:w-8
            min-[580px]:w-9
            min-[768px]:w-10
          " />

              <span className="
            text-[9px] font-semibold
            tracking-[0.18em] text-[#EB5C29]

            min-[360px]:text-[9.5px]
            min-[390px]:text-[10px]
            min-[430px]:text-[10px]
            min-[480px]:text-[11px]
            min-[580px]:text-[11px]
            min-[768px]:text-xs
            min-[992px]:text-[11px]
            min-[1050px]:text-[11px]
            min-[1130px]:text-xs
            min-[1200px]:text-xs
            min-[1280px]:text-[13px]
            min-[1400px]:text-sm

            min-[768px]:tracking-[0.25em]
            min-[1200px]:tracking-[0.3em]
          ">
                OUR PRODUCTS
              </span>
            </div>

            {/* Main heading */}
            <h2 className="
          w-full font-bold
          leading-[1.1] tracking-[-0.04em]

          text-[1.55rem]
          min-[360px]:text-[1.65rem]
          min-[390px]:text-[1.75rem]
          min-[430px]:text-[1.9rem]
          min-[480px]:text-[2rem]
          min-[580px]:text-[2.3rem]
          min-[768px]:text-[2.6rem]
          min-[992px]:text-[2.5rem]
          min-[1050px]:text-[2.6rem]
          min-[1130px]:text-[2.75rem]
          min-[1200px]:text-[2.9rem]
          min-[1280px]:text-[3.4rem]
          min-[1400px]:text-[3.75rem]
        ">
              Software built

              <span className="block text-white/40">
                for real-world impact.
              </span>
            </h2>

            {/* Description */}
            <p className="
          mt-3 max-w-xl
          text-[10px] leading-[1.6] text-white/55

          min-[360px]:text-[10.5px]
          min-[390px]:text-[11px]
          min-[430px]:text-[11.5px]
          min-[480px]:mt-4 min-[480px]:text-xs
          min-[580px]:text-[13px]
          min-[768px]:mt-5 min-[768px]:text-sm
          min-[992px]:text-[13px]
          min-[1050px]:text-[13px]
          min-[1130px]:text-sm
          min-[1200px]:mt-6 min-[1200px]:text-[15px]
          min-[1280px]:text-[15px]
          min-[1400px]:text-base min-[1400px]:leading-7
        ">
              Discover our technology products designed to simplify
              operations, connect people and help organisations work smarter.
            </p>

          </motion.div>

          {/* Products: Responsive flex layout */}
          <div className="
        flex flex-wrap gap-3

        min-[360px]:gap-3.5
        min-[390px]:gap-4
        min-[430px]:gap-4
        min-[480px]:gap-4
        min-[580px]:gap-5
        min-[768px]:gap-5
        min-[992px]:gap-5
        min-[1050px]:gap-5
        min-[1130px]:gap-6
        min-[1200px]:gap-6
        min-[1280px]:gap-7
        min-[1400px]:gap-8
      ">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                {...fadeUp((index % 3) * 0.12)}
                className="
              w-full min-w-0

              min-[320px]:w-full
              min-[360px]:w-full
              min-[390px]:w-full
              min-[430px]:w-full
              min-[480px]:w-full
              min-[580px]:w-full

              min-[768px]:w-[calc((100%-1.25rem)/2)]
              min-[992px]:w-[calc((100%-1.25rem)/2)]

              min-[1050px]:w-[calc((100%-2.5rem)/3)]
              min-[1130px]:w-[calc((100%-3rem)/3)]
              min-[1200px]:w-[calc((100%-3rem)/3)]
              min-[1280px]:w-[calc((100%-3.5rem)/3)]
              min-[1400px]:w-[calc((100%-4rem)/3)]
            "
              >
                <ProductCard
                  product={product}
                  onActivate={(event) =>
                    activateProduct(index, event)
                  }
                  onDeactivate={deactivateProduct}
                />
              </motion.div>
            ))}
          </div>

        </div>
      </section>
    </MotionConfig>

  );
}
