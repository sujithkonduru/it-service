import { useEffect, useState } from "react";

// Change these to your own text
const BADGE = "AI · SOFTWARE · INFRASTRUCTURE";
const PREFIX = "We create";
const WORDS = ["AI Products", "Smart Software", "Cloud Platforms", "Digital Futures"];

const styles = `
  @keyframes heroRise {
    from { opacity: 0; transform: translateY(24px); filter: blur(8px); }
    to   { opacity: 1; transform: translateY(0); filter: blur(0); }
  }
  @keyframes heroShine {
    to { background-position: -200% center; }
  }
  .hero-rise { animation: heroRise .8s cubic-bezier(.2,.8,.2,1) both; }
  .hero-word {
    background: linear-gradient(90deg, #EB5C29, #FFB17C, #fff, #FFB17C, #EB5C29);
    background-size: 200% auto;
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
    animation: heroRise .6s ease both, heroShine 3s linear infinite;
  }
  @media (prefers-reduced-motion: reduce) {
    .hero-rise, .hero-word { animation: none; }
  }
`;

function HeroTopText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % WORDS.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative z-10 w-full text-center">
      <style>{styles}</style>

      <div className="hero-rise inline-flex items-center gap-3 rounded-full border border-[#EB5C29]/40 bg-[#EB5C29]/10 px-5 py-2 backdrop-blur">
        <span className="relative flex h-2 w-2">
          <span className="absolute h-full w-full rounded-full bg-[#EB5C29] opacity-75 motion-safe:animate-ping" />
          <span className="relative h-2 w-2 rounded-full bg-[#EB5C29]" />
        </span>
        <span className="text-[10px] font-semibold tracking-[0.3em] text-[#FFB17C] sm:text-xs">
          {BADGE}
        </span>
      </div>

      <h2
        className="hero-rise mt-6 text-3xl font-bold text-white sm:text-4xl lg:text-5xl"
        style={{ animationDelay: ".2s" }}
      >
        {PREFIX}{" "}
        {/* key restarts the animation on every word change */}
        <span key={WORDS[index]} className="hero-word inline-block">
          {WORDS[index]}
        </span>
      </h2>
    </div>
  );
}

export default HeroTopText;