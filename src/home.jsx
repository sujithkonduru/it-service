
// import { useEffect, useRef, useState } from "react";
// import ITUniverse from "./components/ITUniverse";
// import ProductsSection from "./components/ProductsSection";
// import EnergyTransition from "./components/EnergyTransition";
// import ServicesSection from "./components/ServicesSection";
// import ContactSection from "./components/ContactSection";
import Banner from "./components/Banner";
import OurWork from "./components/OurWork";
import Clients from "./components/Clients";
import FAQ from "./components/FAQ";
function Home() {
  // const portalRef = useRef(null);
  // const [mouse, setMouse] = useState({ x: 0, y: 0 });

  // useEffect(() => {
  //   const portal = portalRef.current;
  //   if (!portal) return;

  //   const handleMouseMove = (event) => {
  //     const rect = portal.getBoundingClientRect();

  //     setMouse({
  //       x: (event.clientX - rect.left) / rect.width - 0.5,
  //       y: (event.clientY - rect.top) / rect.height - 0.5,
  //     });
  //   };

  //   portal.addEventListener("pointermove", handleMouseMove);

  //   return () => {
  //     portal.removeEventListener("pointermove", handleMouseMove);
  //   };
  // }, []);

  return (
    <>
      {/* <nav className="relative z-20 flex items-center justify-between border-b border-white/10 bg-[#0B0B0D]/80 px-6 py-5 backdrop-blur-md md:px-12 lg:px-20">
        <a href="#home" className="flex flex-col">
          <span className="text-2xl font-extrabold tracking-tight text-[#EB5C29]">
            Stackenzo
          </span>
          <span className="text-[9px] tracking-[4px] text-zinc-400">
            IT DEPARTMENT
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {[
            ["Home", "#home"],
            ["Services", "#services"],
            ["Products", "#products"],
            ["Clients", "#clients"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm text-zinc-300 transition-colors duration-300 hover:text-[#EB5C29]"
            >
              {label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="rounded-md border border-[#EB5C29]/50 px-4 py-2 text-sm transition-all duration-300 hover:bg-[#EB5C29] hover:text-white"
        >
          Let's talk ↗
        </a>
      </nav> */}

      {/* Hero and 3D infrastructure background */}
      {/* <section
        id="home"
        className="relative isolate grid min-h-[90vh] items-center gap-10 overflow-hidden px-6 py-12 md:px-12 lg:grid-cols-2 lg:px-20"
      >
        <div className="pointer-events-none absolute inset-0 z-0">
          <ITUniverse />
        </div>

        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#0B0B0D] via-[#0B0B0D]/75 to-[#0B0B0D]/15" />
        <div className="relative z-10 max-w-2xl">
          <p className="mb-6 text-xs font-semibold tracking-[0.35em] text-[#EB5C29]">
            BUILD · INNOVATE · SCALE
          </p>

          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl xl:text-8xl">
            Engineering
            <br />
            what's <span className="text-[#EB5C29]">next.</span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-zinc-400 md:text-lg">
            We build intelligent software, AI-powered products,
            and dependable digital infrastructure.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#services"
              className="rounded-md bg-[#EB5C29] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_35px_#EB5C2940]"
            >
              Explore our services ↗
            </a>

            <a
              href="#products"
              className="rounded-md border border-white/15 bg-black/20 px-6 py-3.5 text-sm transition-all duration-300 hover:border-[#EB5C29] hover:text-[#EB5C29]"
            >
              Explore products
            </a>
          </div>
        </div>

    
        <div
          ref={portalRef}
          className="relative z-10 flex min-h-[350px] items-center justify-center overflow-hidden sm:min-h-[450px]"
        >
          <div className="absolute h-72 w-72 rounded-full bg-[#EB5C29]/10 blur-[90px] sm:h-96 sm:w-96" />
          <div className="relative flex aspect-square w-64 items-center justify-center rounded-full border border-[#EB5C29]/30 bg-[radial-gradient(circle,#29160f_0%,#15100e_45%,#0B0B0D_75%)] shadow-[0_0_80px_#EB5C2915] sm:w-80 lg:w-96">
            <div className="absolute inset-5 rounded-full border border-[#EB5C29]/20" />
            <div className="absolute inset-[14%] rounded-full border border-dashed border-[#EB5C29]/20" />
            <div className="absolute inset-[27%] rounded-full border border-[#EB5C29]/15" />
            <div className="orbit orbit-one">
              <div className="h-3 w-3 rounded-full bg-[#FFB17C] shadow-[0_0_18px_#EB5C29]" />
            </div>
            <div className="orbit orbit-two">
              <div className="h-2.5 w-2.5 rounded-full bg-[#EB5C29] shadow-[0_0_18px_#EB5C29]" />
            </div>
            <div className="orbit orbit-three">
              <div className="h-2 w-2 rounded-full bg-orange-200 shadow-[0_0_14px_#EB5C29]" />
            </div>
            <div
              className="relative z-10 aspect-square w-[40%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#FFB17C_0%,#EB5C29_40%,#6B210D_75%,#0B0B0D_100%)] shadow-[0_0_35px_#EB5C2960,0_0_90px_#EB5C2930] transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${mouse.x * 24}px, ${mouse.y * 24}px, 0)`,
              }}
            />
          </div>
        </div>
      </section> */}
      <Banner />
      {/* <EnergyTransition />
      <ServicesSection />
      <ProductsSection /> */}
      <OurWork />
      <Clients />
      <FAQ />
      {/* <ContactSection /> */}
    </>
  );
}

export default Home;
