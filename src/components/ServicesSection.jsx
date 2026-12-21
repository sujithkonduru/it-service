
import { useEffect, useRef, useState } from "react";
import ParticleUniverse from "./ParticleUniverse";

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
    button: "Explore Web Solutions",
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
    button: "Explore Mobile Solutions",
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
    button: "Explore IoT Solutions",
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
    button: "Explore Infrastructure",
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
    button: "Explore AI Solutions",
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
    button: "Discuss Your Project",
  },
];

function ServiceNavigation({ activeService, onSelect }) {
  return (
    <div className="services-navigation">
      {services.map((service) => {
        const active = activeService.id === service.id;

        return (
          <button
            key={service.id}
            type="button"
            onClick={() => onSelect(service)}
            aria-pressed={active}
            className={`service-nav-item ${
              active ? "service-nav-active" : ""
            }`}
          >
            <span className="service-nav-number">
              {service.number}
            </span>

            <span className="service-nav-title">
              {service.title}
            </span>

            <span className="service-nav-indicator" />
          </button>
        );
      })}
    </div>
  );
}

function ServiceDetails({ service }) {
  return (
    <div
      key={service.id}
      className="service-details"
      aria-live="polite"
    >
      <div className="mb-5 flex items-center gap-3">
        <span className="h-px w-8 bg-[#EB5C29]" />

        <span className="text-xs font-semibold tracking-[0.25em] text-[#EB5C29]">
          {service.category}
        </span>
      </div>

      <div className="mb-3 text-sm font-medium tracking-[0.25em] text-white/35">
        SERVICE / {service.number}
      </div>

      <h2 className="max-w-xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
        {service.title}
        <span className="text-[#EB5C29]">.</span>
      </h2>

      <p className="mt-6 max-w-lg text-base leading-8 text-white/60 sm:text-lg">
        {service.description}
      </p>

      <div className="mt-7 grid grid-cols-1 gap-x-5 gap-y-3 sm:grid-cols-2">
        {service.features.map((feature, index) => (
          <div
            key={feature}
            className="service-feature flex items-center gap-3"
            style={{ animationDelay: `${index * 90}ms` }}
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#EB5C29]/40 text-[10px] text-[#EB5C29]">
              +
            </span>

            <span className="text-sm text-white/75">
              {feature}
            </span>
          </div>
        ))}
      </div>

      <a
        href="#contact"
        className="service-cta group mt-9 inline-flex items-center gap-4 rounded-full border border-[#EB5C29]/60 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#EB5C29] hover:bg-[#EB5C29] hover:shadow-[0_0_30px_rgba(235,92,41,0.25)]"
      >
        {service.button}

        <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </a>
    </div>
  );
}

export default function ServicesSection() {
  const [activeService, setActiveService] = useState(services[0]);
  const [isVisible, setIsVisible] = useState(false);

  const sectionRef = useRef(null);

  // Detect when the services section enters the viewport
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // Automatically change service every 10 seconds.
  // Timer restarts whenever the user manually selects another service.
  useEffect(() => {
    if (!isVisible) return;

    const interval = setInterval(() => {
      setActiveService((currentService) => {
        const currentIndex = services.findIndex(
          (service) => service.id === currentService.id
        );

        const nextIndex = (currentIndex + 1) % services.length;

        return services[nextIndex];
      });
    }, 10000);

    return () => clearInterval(interval);
  }, [isVisible, activeService]);

  return (
    <section
      ref={sectionRef}
      id="services"
      className={`services-section relative overflow-hidden bg-[#0B0B0D] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32 ${
        isVisible ? "services-is-visible" : ""
      }`}
    >
      {/* Background effects */}
      <div className="services-background-glow services-background-glow-one" />
      <div className="services-background-glow services-background-glow-two" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section heading */}
        <div
          className="services-reveal mb-14 max-w-3xl lg:mb-20"
          style={{ transitionDelay: "100ms" }}
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#EB5C29]" />

            <span className="text-xs font-semibold tracking-[0.35em] text-[#EB5C29]">
              OUR CAPABILITIES
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
            Technology that
            <span className="block text-white/40">
              moves you forward.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-7 text-white/50">
            From digital experiences to intelligent systems, we
            engineer technology that transforms ideas into impact.
          </p>
        </div>

        {/* Main showcase */}
        <div
          className="services-reveal services-showcase relative grid min-h-[480px] grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.015] p-5 sm:p-8 lg:min-h-[540px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-4 lg:p-12"
          style={{ transitionDelay: "250ms" }}
        >
          {/* Particle visual */}
          <div className="particle-visual relative order-1 min-h-[300px] sm:min-h-[390px] lg:min-h-[440px]">
            <div className="particle-visual-glow" />

            <ParticleUniverse formation={activeService.id} />

            <div className="particle-visual-label">
              <span className="particle-live-dot" />
              INTERACTIVE SYSTEM / {activeService.number}
            </div>

            <div className="particle-visual-corner">
              STACKENZO
              <span>TECHNOLOGY LAB</span>
            </div>
          </div>

          {/* Service description */}
          <div className="relative z-10 order-2 flex items-center lg:min-h-[440px] lg:pl-8">
            <ServiceDetails service={activeService} />
          </div>

          {/* Decorative border light */}
          <div className="showcase-bottom-line" />
        </div>

        {/* Service navigation */}
        <div
          className="services-reveal mt-7"
          style={{ transitionDelay: "400ms" }}
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-[0.3em] text-white/35">
              EXPLORE OUR SERVICES
            </span>

            <span className="text-[10px] tracking-wider text-white/30">
              {activeService.number} / 06
            </span>
          </div>

          <ServiceNavigation
            activeService={activeService}
            onSelect={setActiveService}
          />
        </div>
      </div>
    </section>
  );
}
