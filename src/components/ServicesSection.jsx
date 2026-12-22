
// import { useEffect, useRef, useState } from "react";
// import ParticleUniverse from "./ParticleUniverse";

// const services = [
//   {
//     id: "website",
//     number: "01",
//     category: "DIGITAL EXPERIENCES",
//     title: "Website Development",
//     description:
//       "We create scalable, high-performance websites that turn ideas into engaging digital experiences.",
//     features: [
//       "Modern web applications",
//       "Business websites & portals",
//       "E-commerce platforms",
//       "Custom web solutions",
//     ],
//     button: "Explore Web Solutions",
//   },
//   {
//     id: "mobile",
//     number: "02",
//     category: "MOBILE TECHNOLOGY",
//     title: "Mobile Applications",
//     description:
//       "We build intuitive mobile applications that connect people, services and businesses through seamless digital experiences.",
//     features: [
//       "Android applications",
//       "iOS applications",
//       "Cross-platform development",
//       "Mobile app integrations",
//     ],
//     button: "Explore Mobile Solutions",
//   },
//   {
//     id: "iot",
//     number: "03",
//     category: "INTELLIGENT SYSTEMS",
//     title: "Embedded Systems & IoT",
//     description:
//       "We connect intelligent hardware, sensors and software to create smarter, automated and connected solutions.",
//     features: [
//       "Embedded development",
//       "IoT device integration",
//       "Sensor-based automation",
//       "Hardware-software solutions",
//     ],
//     button: "Explore IoT Solutions",
//   },
//   {
//     id: "network",
//     number: "04",
//     category: "CONNECTED INFRASTRUCTURE",
//     title: "Networking & Infrastructure",
//     description:
//       "We design reliable network infrastructure that keeps systems connected, secure and performing at their best.",
//     features: [
//       "Network architecture",
//       "Server infrastructure",
//       "Cloud & system integration",
//       "Infrastructure monitoring",
//     ],
//     button: "Explore Infrastructure",
//   },
//   {
//     id: "ai",
//     number: "05",
//     category: "INTELLIGENT AUTOMATION",
//     title: "AI Agents & Automation",
//     description:
//       "We build intelligent AI agents that reason, interact with tools, automate workflows and transform how businesses operate.",
//     features: [
//       "Autonomous AI agents",
//       "Multi-agent systems",
//       "Business workflow automation",
//       "LLM & tool integrations",
//     ],
//     button: "Explore AI Solutions",
//   },
//   {
//     id: "custom",
//     number: "06",
//     category: "INNOVATION & ENGINEERING",
//     title: "Custom Solutions",
//     description:
//       "We engineer tailored technology solutions that solve complex business challenges and bring ambitious ideas to life.",
//     features: [
//       "Business automation",
//       "AI-powered applications",
//       "Custom software platforms",
//       "Technology consulting",
//     ],
//     button: "Discuss Your Project",
//   },
// ];

// function ServiceNavigation({ activeService, onSelect }) {
//   return (
//     <div className="services-navigation">
//       {services.map((service) => {
//         const active = activeService.id === service.id;

//         return (
//           <button
//             key={service.id}
//             type="button"
//             onClick={() => onSelect(service)}
//             aria-pressed={active}
//             className={`service-nav-item ${
//               active ? "service-nav-active" : ""
//             }`}
//           >
//             <span className="service-nav-number">
//               {service.number}
//             </span>

//             <span className="service-nav-title">
//               {service.title}
//             </span>

//             <span className="service-nav-indicator" />
//           </button>
//         );
//       })}
//     </div>
//   );
// }

// function ServiceDetails({ service }) {
//   return (
//     <div
//       key={service.id}
//       className="service-details"
//       aria-live="polite"
//     >
//       <div className="mb-5 flex items-center gap-3">
//         <span className="h-px w-8 bg-[#EB5C29]" />

//         <span className="text-xs font-semibold tracking-[0.25em] text-[#EB5C29]">
//           {service.category}
//         </span>
//       </div>

//       <div className="mb-3 text-sm font-medium tracking-[0.25em] text-white/35">
//         SERVICE / {service.number}
//       </div>

//       <h2 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
//         {service.title}
//         <span className="text-[#EB5C29]">.</span>
//       </h2>

//       <p className="mt-6 max-w-lg text-base leading-8 text-white/60 sm:text-lg">
//         {service.description}
//       </p>

//       <div className="mt-7 grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2">
//         {service.features.map((feature, index) => (
//           <div
//             key={feature}
//             className="service-feature flex items-center gap-3"
//             style={{ animationDelay: `${index * 90}ms` }}
//           >
//             <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#EB5C29]/40 text-[10px] text-[#EB5C29]">
//               +
//             </span>

//             <span className="text-sm text-white/75">
//               {feature}
//             </span>
//           </div>
//         ))}
//       </div>

//       <a
//         href="#contact"
//         className="service-cta group mt-9 inline-flex items-center gap-4 rounded-full border border-[#EB5C29]/60 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#EB5C29] hover:bg-[#EB5C29] hover:shadow-[0_0_30px_rgba(235,92,41,0.25)]"
//       >
//         {service.button}

//         <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
//           →
//         </span>
//       </a>
//     </div>
//   );
// }

// export default function ServicesSection() {
//   const [activeService, setActiveService] = useState(services[0]);
//   const [isVisible, setIsVisible] = useState(false);

//   const sectionRef = useRef(null);

//   // Detect when the services section enters the viewport
//   useEffect(() => {
//     const section = sectionRef.current;

//     if (!section) return;

//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         setIsVisible(entry.isIntersecting);
//       },
//       {
//         threshold: 0.15,
//       }
//     );

//     observer.observe(section);

//     return () => observer.disconnect();
//   }, []);

//   // Automatically change service every 10 seconds.
//   // Timer restarts whenever the user manually selects another service.
//   useEffect(() => {
//     if (!isVisible) return;

//     const interval = setInterval(() => {
//       setActiveService((currentService) => {
//         const currentIndex = services.findIndex(
//           (service) => service.id === currentService.id
//         );

//         const nextIndex = (currentIndex + 1) % services.length;

//         return services[nextIndex];
//       });
//     }, 10000);

//     return () => clearInterval(interval);
//   }, [isVisible, activeService]);

//   return (
//     <section
//       ref={sectionRef}
//       id="services"
//       className={`services-section relative overflow-hidden bg-[#0B0B0D] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32 ${
//         isVisible ? "services-is-visible" : ""
//       }`}
//     >
//       {/* Background effects */}
//       <div className="services-background-glow services-background-glow-one" />
//       <div className="services-background-glow services-background-glow-two" />

//       <div className="relative z-10 mx-auto max-w-7xl">

//         {/* Section heading */}
//         <div
//           className="services-reveal mb-14 max-w-3xl lg:mb-20"
//           style={{ transitionDelay: "100ms" }}
//         >
//           <div className="mb-5 flex items-center gap-3">
//             <span className="h-px w-10 bg-[#EB5C29]" />

//             <span className="text-xs font-semibold tracking-[0.35em] text-[#EB5C29]">
//               OUR CAPABILITIES
//             </span>
//           </div>

//           <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
//             Technology that
//             <span className="block text-white/40">
//               moves you forward.
//             </span>
//           </h2>

//           <p className="mt-6 max-w-xl text-base leading-7 text-white/50">
//             From digital experiences to intelligent systems, we
//             engineer technology that transforms ideas into impact.
//           </p>
//         </div>

//         {/* Main showcase */}
//         <div
//           className="services-reveal services-showcase relative grid min-h-[480px] grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.015] p-5 sm:p-8 lg:min-h-[540px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-4 lg:p-12"
//           style={{ transitionDelay: "250ms" }}
//         >
//           {/* Particle visual */}
//           <div className="particle-visual relative order-1 min-h-[300px] sm:min-h-[390px] lg:min-h-[440px]">
//             <div className="particle-visual-glow" />

//             <ParticleUniverse formation={activeService.id} />

//             <div className="particle-visual-label">
//               <span className="particle-live-dot" />
//               INTERACTIVE SYSTEM / {activeService.number}
//             </div>

//             <div className="particle-visual-corner">
//               STACKENZO
//               <span>TECHNOLOGY LAB</span>
//             </div>
//           </div>

//           {/* Service description */}
//           <div className="relative z-10 order-2 flex items-center lg:min-h-[440px] lg:pl-8">
//             <ServiceDetails service={activeService} />
//           </div>

//           {/* Decorative border light */}
//           <div className="showcase-bottom-line" />
//         </div>

//         {/* Service navigation */}
//         <div
//           className="services-reveal mt-7"
//           style={{ transitionDelay: "400ms" }}
//         >
//           <div className="mb-4 flex items-center justify-between">
//             <span className="text-[10px] font-semibold tracking-[0.3em] text-white/35">
//               EXPLORE OUR SERVICES
//             </span>

//             <span className="text-[10px] tracking-wider text-white/30">
//               {activeService.number} / 06
//             </span>
//           </div>

//           <ServiceNavigation
//             activeService={activeService}
//             onSelect={setActiveService}
//           />
//         </div>
//       </div>
//     </section>
//   );
// }




import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useInView, useMotionTemplate, useMotionValue, useScroll, useTransform } from "motion/react";
import ParticleUniverse from "./ParticleUniverse";

const AUTO_DELAY = 10; // seconds

const services = [
  {
    id: "website",
    number: "01",
    category: "DIGITAL EXPERIENCES",
    title: "Website Development",
    description:
      "We create scalable, high-performance websites that turn ideas into engaging digital experiences.",
    features: [
      "Modern web applications",
      "Business websites & portals",
      "E-commerce platforms",
      "Custom web solutions",
    ],
  },
  {
    id: "mobile",
    number: "02",
    category: "MOBILE TECHNOLOGY",
    title: "Mobile Applications",
    description:
      "We build intuitive mobile applications that connect people, services and businesses through seamless digital experiences.",
    features: [
      "Android applications",
      "iOS applications",
      "Cross-platform development",
      "Mobile app integrations",
    ],
  },
  {
    id: "iot",
    number: "03",
    category: "INTELLIGENT SYSTEMS",
    title: "Embedded Systems & IoT",
    description:
      "We connect intelligent hardware, sensors and software to create smarter, automated and connected solutions.",
    features: [
      "Embedded development",
      "IoT device integration",
      "Sensor-based automation",
      "Hardware-software solutions",
    ],
  },
  {
    id: "network",
    number: "04",
    category: "CONNECTED INFRASTRUCTURE",
    title: "Networking & Infrastructure",
    description:
      "We design reliable network infrastructure that keeps systems connected, secure and performing at their best.",
    features: [
      "Network architecture",
      "Server infrastructure",
      "Cloud & system integration",
      "Infrastructure monitoring",
    ],
  },
  {
    id: "ai",
    number: "05",
    category: "INTELLIGENT AUTOMATION",
    title: "AI Agents & Automation",
    description:
      "We build intelligent AI agents that reason, interact with tools, automate workflows and transform how businesses operate.",
    features: [
      "Autonomous AI agents",
      "Multi-agent systems",
      "Business workflow automation",
      "LLM & tool integrations",
    ],
  },
  {
    id: "custom",
    number: "06",
    category: "INNOVATION & ENGINEERING",
    title: "Custom Solutions",
    description:
      "We engineer tailored technology solutions that solve complex business challenges and bring ambitious ideas to life.",
    features: [
      "Business automation",
      "AI-powered applications",
      "Custom software platforms",
      "Technology consulting",
    ],
  },
];

// ---------- LEFT: animated visual ----------
function ServiceVisual({ service }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="particle-visual relative isolate min-h-[550px] overflow-hidden rounded-3xl border border-white/10 bg-white/[0.015] lg:min-h-[500px]"
    >
      {/* breathing light */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.25, 1], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-[22%] rounded-full bg-[#EB5C29]/20 blur-[80px]"
      />

      <ParticleUniverse formation={service.id} />

      {/* rotating rings with orbiting dots */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {[
          { size: "w-[94%]", duration: 18, turn: 360, style: "border-dashed border-[#EB5C29]/35" },
          { size: "w-[94%]", duration: 28, turn: -360, style: "border-[#EB5C29]/20" },
          { size: "w-[94%]", duration: 40, turn: 360, style: "border-white/10" },
        ].map((ring) => (
          <motion.div
            key={ring.size}
            animate={{ rotate: ring.turn }}
            transition={{ duration: ring.duration, repeat: Infinity, ease: "linear" }}
            className={`absolute aspect-square max-h-[94%] rounded-full border ${ring.size} ${ring.style}`}
          >
            <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-[#FFB17C] shadow-[0_0_16px_4px_#EB5C29]" />
          </motion.div>
        ))}

        {/* pulse wave each time the service changes */}
        <motion.div
          key={service.id}
          initial={{ scale: 0.2, opacity: 0.9 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute aspect-square w-1/2 rounded-full border-2 border-[#EB5C29]"
        />
      </div>

      {/* scanning light */}
      <motion.div
        aria-hidden="true"
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 4.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        className="pointer-events-none absolute inset-x-8 h-px bg-gradient-to-r from-transparent via-[#FFB17C] to-transparent shadow-[0_0_20px_3px_#EB5C2980]"
      />

      {/* corner brackets */}
      {["left-4 top-4 border-l-2 border-t-2", "right-4 top-4 border-r-2 border-t-2", "bottom-4 left-4 border-b-2 border-l-2", "bottom-4 right-4 border-b-2 border-r-2"].map((corner) => (
        <span key={corner} aria-hidden="true" className={`pointer-events-none absolute h-6 w-6 border-[#EB5C29]/60 ${corner}`} />
      ))}

      {/* big number and title of the selected service */}
      <AnimatePresence mode="wait">
        <motion.div
          key={service.id}
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none absolute bottom-7 left-7 right-7"
        >
          <span className="block text-5xl font-bold text-[#EB5C29] sm:text-7xl">{service.number}</span>
          <span className="mt-1 block text-[10px] font-semibold tracking-[0.25em] text-white/70 sm:text-xs">
            {service.category}
          </span>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}

// ---------- RIGHT: clickable options ----------
function ServiceOption({ service, active, autoPlay, onSelect }) {
  // light that follows the mouse
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const spotlight = useMotionTemplate`radial-gradient(260px circle at ${x}px ${y}px, rgba(235,92,41,0.22), transparent 70%)`;

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  };

  return (
    // <motion.div
    //   variants={{ hidden: { opacity: 0, x: 60 }, show: { opacity: 1, x: 0 } }}
    //   onPointerMove={handleMove}
    //   onPointerLeave={() => { x.set(-300); y.set(-300); }}
    //   whileHover={{ x: -6 }}
    //   className={`group relative overflow-hidden rounded-2xl border transition-[border-color,box-shadow,background-color] duration-500 ${active
    //     ? "border-[#EB5C29] bg-[#1A100C] shadow-[0_0_45px_rgba(235,92,41,0.35)]"
    //     : "border-white/10 bg-white/[0.025] hover:border-[#EB5C29]/50"
    //     }`}
    // >
    //   <motion.div aria-hidden="true" style={{ background: spotlight }} className="pointer-events-none absolute inset-0" />

    //   {active && (
    //     <span aria-hidden="true" className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full bg-[#EB5C29]/35 blur-3xl" />
    //   )}

    //   <button
    //     type="button"
    //     onClick={onSelect}
    //     aria-expanded={active}
    //     className="relative flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left sm:gap-4 sm:px-6"
    //   >
    //     <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all duration-500 ${active ? "bg-[#EB5C29] text-white shadow-[0_0_22px_#EB5C29]" : "border border-white/15 text-white/50"
    //       }`}>
    //       {service.number}
    //     </span>

    //     <span className={`flex-1 text-base font-semibold text-[1rem] ${active ? "text-white" : "text-white/70 group-hover:text-white"}`}>
    //       {service.title}
    //     </span>

    //     <motion.span animate={{ rotate: active ? 90 : 0 }} className="text-xl text-[#EB5C29]">

    //     </motion.span>
    //   </button>

    //   <AnimatePresence initial={false}>
    //     {active && (
    //       <motion.div
    //         initial={{ height: 0, opacity: 0 }}
    //         animate={{ height: "auto", opacity: 1 }}
    //         exit={{ height: 0, opacity: 0 }}
    //         transition={{ duration: 0.4, ease: "easeInOut" }}
    //         className="relative overflow-hidden"
    //       >
    //         <div className="px-4 pb-6 sm:px-6">
    //           <p className="text-sm leading-7 text-white/65">{service.description}</p>

    //           <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
    //             {service.features.map((feature, index) => (
    //               <motion.div
    //                 key={feature}
    //                 initial={{ opacity: 0, x: 20 }}
    //                 animate={{ opacity: 1, x: 0 }}
    //                 transition={{ delay: 0.15 + index * 0.08 }}
    //                 className="flex items-center gap-3"
    //               >
    //                 <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#EB5C29] shadow-[0_0_10px_2px_#EB5C29]" />
    //                 <span className="text-sm text-white/80">{feature}</span>
    //               </motion.div>
    //             ))}
    //           </div>
    //         </div>
    //       </motion.div>
    //     )}
    //   </AnimatePresence>

    //   {/* time left before the next service */}
    //   {active && autoPlay && (
    //     <motion.span
    //       aria-hidden="true"
    //       initial={{ scaleX: 0 }}
    //       animate={{ scaleX: 1 }}
    //       transition={{ duration: AUTO_DELAY, ease: "linear" }}
    //       className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-[#EB5C29] to-[#FFB17C]"
    //     />
    //   )}
    // </motion.div>


    <motion.div
      variants={{ hidden: { opacity: 0, x: 60 }, show: { opacity: 1, x: 0 } }}
      onPointerMove={handleMove}
      onPointerLeave={() => { x.set(-300); y.set(-300); }}
      whileHover={{ x: -6 }}
      className={`group relative overflow-hidden rounded-2xl border
    transition-[border-color,box-shadow,background-color] duration-500
    max-[1400px]:rounded-xl
    max-[1280px]:rounded-lg
    max-[768px]:rounded-xl
    max-[430px]:rounded-lg
    ${active
          ? "border-[#EB5C29] bg-[#1A100C] shadow-[0_0_45px_rgba(235,92,41,0.35)]"
          : "border-white/10 bg-white/[0.025] hover:border-[#EB5C29]/50"
        }`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0"
      />

      {active && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full bg-[#EB5C29]/35 blur-3xl
        max-[1280px]:h-36 max-[1280px]:w-36
        max-[992px]:h-32 max-[992px]:w-32
        max-[580px]:h-24 max-[580px]:w-24"
        />
      )}

      <button
        type="button"
        onClick={onSelect}
        aria-expanded={active}
        className="relative flex w-full cursor-pointer items-center gap-3 px-4 py-4 text-left
      sm:gap-4 sm:px-6
      max-[1400px]:gap-3 max-[1400px]:px-5 max-[1400px]:py-3.5
      max-[1280px]:gap-2.5 max-[1280px]:px-4 max-[1280px]:py-3
      max-[1200px]:gap-2 max-[1200px]:px-3.5
      max-[1130px]:py-2.5
      max-[1050px]:px-3
      max-[992px]:gap-3 max-[992px]:px-4
      max-[768px]:gap-2.5 max-[768px]:px-3.5
      max-[580px]:gap-2 max-[580px]:px-3 max-[580px]:py-2.5
      max-[480px]:px-2.5
      max-[430px]:gap-2 max-[430px]:px-2.5 max-[430px]:py-2
      max-[390px]:px-2
      max-[360px]:gap-1.5
      max-[320px]:px-2"
      >
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-all duration-500
        max-[1400px]:h-9 max-[1400px]:w-9 max-[1400px]:text-[11px]
        max-[1280px]:h-8 max-[1280px]:w-8 max-[1280px]:text-[10px]
        max-[1200px]:h-[30px] max-[1200px]:w-[30px]
        max-[1130px]:h-7 max-[1130px]:w-7
        max-[992px]:h-8 max-[992px]:w-8
        max-[768px]:h-7 max-[768px]:w-7
        max-[580px]:h-7 max-[580px]:w-7 max-[580px]:text-[9px]
        max-[430px]:h-6 max-[430px]:w-6
        max-[390px]:h-[22px] max-[390px]:w-[22px]
        max-[360px]:h-5 max-[360px]:w-5
        ${active
              ? "bg-[#EB5C29] text-white shadow-[0_0_22px_#EB5C29]"
              : "border border-white/15 text-white/50"
            }`}
        >
          {service.number}
        </span>

        <span
          className={`flex-1 text-base font-semibold
        max-[1400px]:text-[15px]
        max-[1280px]:text-sm
        max-[1200px]:text-[13px]
        max-[1130px]:text-xs
        max-[1050px]:text-[11px]
        max-[992px]:text-sm
        max-[768px]:text-[13px]
        max-[580px]:text-xs
        max-[480px]:text-[11px]
        max-[430px]:text-[10px]
        max-[390px]:text-[9px]
        max-[360px]:text-[9px]
        max-[320px]:text-[8px]
        ${active ? "text-white" : "text-white/70 group-hover:text-white"}`}
        >
          {service.title}
        </span>

        <motion.span
          animate={{ rotate: active ? 90 : 0 }}
          className="shrink-0 text-xl text-[#EB5C29]
        max-[1280px]:text-lg
        max-[1130px]:text-base
        max-[768px]:text-lg
        max-[480px]:text-base
        max-[390px]:text-sm"
        >
          {/* Your existing icon */}
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {active && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="relative overflow-hidden"
          >
            <div className="px-4 pb-6 sm:px-6
          max-[1400px]:px-5 max-[1400px]:pb-5
          max-[1280px]:px-4 max-[1280px]:pb-4
          max-[1200px]:px-3.5
          max-[1050px]:px-3
          max-[992px]:px-4
          max-[768px]:px-3.5
          max-[580px]:px-3 max-[580px]:pb-3
          max-[430px]:px-2.5 max-[430px]:pb-2.5
          max-[390px]:px-2
          max-[320px]:px-2"
            >
              <p className="text-sm leading-7 text-white/65
            max-[1400px]:text-[13px] max-[1400px]:leading-6
            max-[1280px]:text-xs max-[1280px]:leading-[1.6]
            max-[1200px]:text-[11px]
            max-[1130px]:text-[10px]
            max-[992px]:text-xs
            max-[768px]:text-[11px]
            max-[580px]:text-[10px]
            max-[430px]:text-[9px]
            max-[390px]:text-[8px]
            max-[320px]:text-[8px]"
              >
                {service.description}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2
            max-[1400px]:mt-3 max-[1400px]:gap-2.5
            max-[1280px]:mt-3 max-[1280px]:gap-2
            max-[1130px]:mt-2.5
            max-[768px]:gap-2
            max-[580px]:mt-2
            max-[430px]:gap-1.5"
              >
                {service.features.map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + index * 0.08 }}
                    className="flex items-center gap-3
                  max-[1280px]:gap-2
                  max-[768px]:gap-2
                  max-[430px]:gap-1.5"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#EB5C29] shadow-[0_0_10px_2px_#EB5C29]
                  max-[1280px]:h-1 max-[1280px]:w-1
                  max-[430px]:h-1 max-[430px]:w-1"
                    />
                    <span className="text-sm text-white/80
                  max-[1400px]:text-[13px]
                  max-[1280px]:text-xs
                  max-[1200px]:text-[11px]
                  max-[1130px]:text-[10px]
                  max-[992px]:text-xs
                  max-[768px]:text-[11px]
                  max-[580px]:text-[10px]
                  max-[430px]:text-[9px]
                  max-[390px]:text-[8px]"
                    >
                      {feature}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {active && autoPlay && (
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: AUTO_DELAY, ease: "linear" }}
          className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-[#EB5C29] to-[#FFB17C]"
        />
      )}
    </motion.div>

  );
}

export default function ServicesSection() {
  const [activeService, setActiveService] = useState(services[0]);
  const [isDesktop, setIsDesktop] = useState(false);
  const sectionRef = useRef(null);
  const isVisible = useInView(sectionRef, { amount: 0.15 });

  // auto change only on large screens, so the page doesn't jump on phones
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const update = () => setIsDesktop(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const autoPlay = isDesktop && isVisible;

  // shrink the left panel as the page scrolls
  const gridRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start 96px", "start -104px"], // [starts shrinking, finishes]
  });
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 0.72]); // 0.72 = final size
  // give up the freed space, so the panel stays stuck for longer
  const visualGap = useTransform(visualScale, (scale) => (scale - 1) * 500);

  // the timer restarts whenever the selected service changes
  useEffect(() => {
    if (!autoPlay) return;

    const timer = setTimeout(() => {
      const index = services.findIndex((service) => service.id === activeService.id);
      setActiveService(services[(index + 1) % services.length]);
    }, AUTO_DELAY * 1000);

    return () => clearTimeout(timer);
  }, [autoPlay, activeService]);

  return (
    // <MotionConfig reducedMotion="user">
    //   <section
    //     ref={sectionRef}
    //     id="services"
    //     className="relative w-full isolate overflow-visible bg-[#0B0B0D] py-16 text-white sm:px-8 sm:py-24 lg:px-[10px] lg:py-32 xl:px-[10px]"
    //   >
    //     <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[420px] w-[420px] rounded-full bg-[#EB5C29]/10 blur-[130px]" />
    //     <div className="pointer-events-none absolute -right-40 bottom-10 -z-10 h-[420px] w-[420px] rounded-full bg-[#EB5C29]/10 blur-[130px]" />

    //     <div className="mx-auto max-w-7xl">
    //       <motion.div
    //         initial={{ opacity: 0, y: 40 }}
    //         whileInView={{ opacity: 1, y: 0 }}
    //         viewport={{ once: true }}
    //         transition={{ duration: 0.7 }}
    //         className="mb-10 max-w-3xl lg:mb-16"
    //       >
    //         <div className="mb-5 flex items-center gap-3">
    //           <span className="h-px w-10 bg-[#EB5C29]" />
    //           <span className="text-xs font-semibold tracking-[0.35em] text-[#EB5C29]">OUR CAPABILITIES</span>
    //         </div>

    //         <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
    //           Technology that
    //           <span className="block bg-gradient-to-r from-[#EB5C29] to-[#FFB17C] bg-clip-text text-transparent">
    //             moves you forward.
    //           </span>
    //         </h2>

    //         <p className="mt-6 max-w-xl text-base leading-7 text-white/55">
    //           From digital experiences to intelligent systems, we
    //           engineer technology that transforms ideas into impact.
    //         </p>
    //       </motion.div>

    //       <div ref={gridRef} className="relative grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-10">
    //         <div className="lg:sticky lg:top-24">
    //           <motion.div style={{ scale: isDesktop ? visualScale : 1, marginBottom: isDesktop ? visualGap : 0, transformOrigin: "top center" }}>
    //             <ServiceVisual service={activeService} />
    //           </motion.div>
    //         </div>

    //         <motion.div
    //           initial="hidden"
    //           whileInView="show"
    //           viewport={{ once: true, amount: 0.1 }}
    //           transition={{ staggerChildren: 0.1 }}
    //           className="space-y-3"
    //         >
    //           {services.map((service) => (
    //             <ServiceOption
    //               key={service.id}
    //               service={service}
    //               active={service.id === activeService.id}
    //               autoPlay={autoPlay}
    //               onSelect={() => setActiveService(service)}
    //             />
    //           ))}
    //         </motion.div>
    //       </div>
    //     </div>
    //   </section>
    // </MotionConfig>


    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="services"
        className="
      relative isolate w-full overflow-visible
      bg-[#0B0B0D] text-white

      px-3 py-10
      min-[360px]:px-3.5 min-[360px]:py-11
      min-[390px]:px-4 min-[390px]:py-12
      min-[430px]:px-5
      min-[480px]:px-6 min-[480px]:py-14
      min-[580px]:px-7 min-[580px]:py-16
      min-[768px]:px-8 min-[768px]:py-18
      min-[992px]:px-6 min-[992px]:py-20
      min-[1050px]:px-7 min-[1050px]:py-22
      min-[1130px]:px-8 min-[1130px]:py-24
      min-[1200px]:px-9 min-[1200px]:py-26
      min-[1280px]:px-20 min-[1280px]:py-28
      min-[1400px]:px-14 min-[1400px]:py-32
    "
      >
        {/* Background effects */}
        <div className="
      pointer-events-none absolute -left-40 top-20 -z-10
      h-[clamp(180px,30vw,420px)]
      w-[clamp(180px,30vw,420px)]
      rounded-full bg-[#EB5C29]/10 blur-[100px]
      min-[768px]:blur-[120px]
      min-[1200px]:blur-[130px]
    " />

        <div className="
      pointer-events-none absolute -right-40 bottom-10 -z-10
      h-[clamp(180px,30vw,420px)]
      w-[clamp(180px,30vw,420px)]
      rounded-full bg-[#EB5C29]/10 blur-[100px]
      min-[768px]:blur-[120px]
      min-[1200px]:blur-[130px]
    " />

        <div className="mx-auto w-full max-w-7xl">

          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="
          mb-7 w-full max-w-3xl
          min-[360px]:mb-8
          min-[390px]:mb-9
          min-[430px]:mb-10
          min-[480px]:mb-11
          min-[580px]:mb-12
          min-[768px]:mb-13
          min-[992px]:mb-14
          min-[1050px]:mb-14
          min-[1130px]:mb-15
          min-[1200px]:mb-16
          min-[1280px]:mb-17
          min-[1400px]:mb-18
        "
          >
            {/* Label */}
            <div className="
          mb-3 flex items-center gap-2
          min-[390px]:mb-3.5
          min-[430px]:gap-2.5
          min-[580px]:mb-4
          min-[768px]:gap-3
          min-[992px]:mb-5
        ">
              <span className="
            h-px w-6 bg-[#EB5C29]
            min-[360px]:w-7
            min-[430px]:w-8
            min-[580px]:w-9
            min-[768px]:w-10
          " />

              <span className="
            text-[9px] font-semibold tracking-[0.18em]
            text-[#EB5C29]
            min-[360px]:text-[9.5px]
            min-[390px]:text-[10px]
            min-[430px]:text-[10.5px]
            min-[480px]:text-[11px]
            min-[580px]:text-[11px]
            min-[768px]:text-xs
            min-[992px]:text-[11px]
            min-[1050px]:text-[11px]
            min-[1130px]:text-xs
            min-[1200px]:text-xs
            min-[1280px]:text-[13px]
            min-[1400px]:text-sm
          ">
                OUR CAPABILITIES
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="
          text-[1.65rem] font-bold
          leading-[1.12] tracking-[-0.04em]

          min-[360px]:text-[1.75rem]
          min-[390px]:text-[1.85rem]
          min-[430px]:text-[2rem]
          min-[480px]:text-[2.15rem]
          min-[580px]:text-[2.4rem]
          min-[768px]:text-[2.8rem]
          min-[992px]:text-[2.6rem]
          min-[1050px]:text-[2.75rem]
          min-[1130px]:text-[2.9rem]
          min-[1200px]:text-[3.1rem]
          min-[1280px]:text-[3.4rem]
          min-[1400px]:text-[4rem]
        ">
              Technology that

              <span className="
            block bg-gradient-to-r from-[#EB5C29] to-[#FFB17C]
            bg-clip-text text-transparent
          ">
                moves you forward.
              </span>
            </h2>

            {/* Description */}
            <p className="
          mt-3 max-w-xl
          text-[11px] leading-[1.65] text-white/55

          min-[360px]:text-[11.5px]
          min-[390px]:mt-3.5 min-[390px]:text-xs
          min-[430px]:text-[12.5px]
          min-[480px]:mt-4 min-[480px]:text-[13px]
          min-[580px]:mt-5 min-[580px]:text-sm
          min-[768px]:mt-5 min-[768px]:text-[15px]
          min-[992px]:mt-5 min-[992px]:text-[13px]
          min-[1050px]:text-[13px]
          min-[1130px]:text-sm
          min-[1200px]:mt-6 min-[1200px]:text-[15px]
          min-[1280px]:text-base
          min-[1400px]:text-base
        ">
              From digital experiences to intelligent systems, we
              engineer technology that transforms ideas into impact.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div
            ref={gridRef}
            className="
          relative grid grid-cols-1 items-start
          gap-4

          min-[360px]:gap-4
          min-[390px]:gap-4
          min-[430px]:gap-5
          min-[480px]:gap-5
          min-[580px]:gap-6
          min-[768px]:gap-7

          min-[992px]:grid-cols-2 min-[992px]:gap-5
          min-[1050px]:gap-5
          min-[1130px]:gap-6
          min-[1200px]:gap-7
          min-[1280px]:gap-8
          min-[1400px]:gap-10
        "
          >

            {/* Left Sticky Visual */}
            <div className="
          relative min-w-0

          min-[992px]:sticky
          min-[992px]:top-24
          min-[992px]:self-start

          min-[1050px]:top-24
          min-[1200px]:top-24
          min-[1280px]:top-28
        ">
              <motion.div
                style={{
                  scale: isDesktop ? visualScale : 1,
                  marginBottom: isDesktop ? visualGap : 0,
                  transformOrigin: "top center",
                }}
              >
                <ServiceVisual service={activeService} />
              </motion.div>
            </div>

            {/* Right Service Options */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.1 }}
              transition={{ staggerChildren: 0.1 }}
              className="
            min-w-0 space-y-2

            min-[360px]:space-y-2
            min-[390px]:space-y-2
            min-[430px]:space-y-2.5
            min-[480px]:space-y-2.5
            min-[580px]:space-y-3
            min-[768px]:space-y-3.5

            min-[992px]:space-y-2.5
            min-[1050px]:space-y-2.5
            min-[1130px]:space-y-3
            min-[1200px]:space-y-3
            min-[1280px]:space-y-3.5
            min-[1400px]:space-y-4
          "
            >
              {services.map((service) => (
                <ServiceOption
                  key={service.id}
                  service={service}
                  active={service.id === activeService.id}
                  autoPlay={autoPlay}
                  onSelect={() => setActiveService(service)}
                />
              ))}
            </motion.div>

          </div>
        </div>
      </section>
    </MotionConfig>

  );
}