
import { useEffect, useRef, useState } from "react";

export default function EnergyTransition() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(false);

useEffect(() => {
  const section = sectionRef.current;
  if (!section) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setActive(true);
        observer.disconnect();
      }
    },
    {
      threshold: 0.6,
      rootMargin: "0px 0px -80px 0px",
    }
  );

  observer.observe(section);

  return () => observer.disconnect();
}, []);

  return (
    <section
      ref={sectionRef}
      className={`energy-transition ${active ? "energy-transition-active" : ""}`}
      aria-label="Energy transition into services"
    >
      {/* Background glow */}
      <div className="energy-atmosphere" />

      {/* Lines flowing down from the hero */}
      <svg
        className="energy-paths"
        viewBox="0 0 1000 330"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="energyLine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EB5C29" stopOpacity="0" />
            <stop offset="55%" stopColor="#EB5C29" stopOpacity=".7" />
            <stop offset="100%" stopColor="#FFB184" stopOpacity=".95" />
          </linearGradient>
        </defs>

        <path d="M150 0 C150 100 390 90 500 230" />
        <path d="M350 0 C350 95 440 130 500 230" />
        <path d="M500 0 C500 90 500 145 500 230" />
        <path d="M650 0 C650 95 560 130 500 230" />
        <path d="M850 0 C850 100 610 90 500 230" />
      </svg>

      {/* Descending energy particles */}
      <div className="energy-particles" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <span
            key={i}
            className={`energy-particle energy-particle-${i + 1}`}
          />
        ))}
      </div>

      {/* Central light bulb */}
      <div className="bulb-stage">
        <div className="bulb-halo" />
        <div className="bulb-ring bulb-ring-one" />
        <div className="bulb-ring bulb-ring-two" />

        <svg
          className="energy-bulb"
          viewBox="0 0 120 160"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="bulbGlass" x1="20" y1="15" x2="100" y2="100">
              <stop offset="0%" stopColor="#FFF2E8" />
              <stop offset="40%" stopColor="#FF9A63" />
              <stop offset="100%" stopColor="#EB5C29" />
            </linearGradient>

            <filter id="bulbGlow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
          </defs>

          {/* Glow silhouette */}
          <path
            className="bulb-glow-shape"
            d="M60 13 C35 13 17 32 17 56 C17 75 28 85 39 101 L42 116 L78 116 L81 101 C92 85 103 75 103 56 C103 32 85 13 60 13Z"
            fill="#EB5C29"
            filter="url(#bulbGlow)"
          />

          {/* Glass */}
          <path
            className="bulb-glass"
            d="M60 13 C35 13 17 32 17 56 C17 75 28 85 39 101 L42 116 L78 116 L81 101 C92 85 103 75 103 56 C103 32 85 13 60 13Z"
            fill="url(#bulbGlass)"
            stroke="#FFC19F"
            strokeWidth="2"
          />

          {/* Inner filament */}
          <path
            className="bulb-filament"
            d="M45 63 L45 76 L52 85 L52 96 M75 63 L75 76 L68 85 L68 96 M45 63 Q60 49 75 63"
            stroke="#FFF8F0"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Bulb base */}
          <path
            d="M42 116 L78 116 L76 126 L44 126 Z"
            fill="#A7ADB4"
            stroke="#E9EDF2"
            strokeWidth="1.5"
          />
          <path d="M45 132 L75 132 M47 138 L73 138 M51 144 L69 144"
            stroke="#A7ADB4"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M52 149 L68 149 L64 154 L56 154 Z"
            fill="#EB5C29"
          />
        </svg>

        {/* Energy burst below the bulb */}
        <div className="bulb-energy-burst" />
      </div>

      <div className="energy-caption" >
        <span className="energy-caption-line" />
        <p>IDEAS INTO INTELLIGENCE</p>
        <span className="energy-caption-line" />
      </div>
    </section>
  );
}
