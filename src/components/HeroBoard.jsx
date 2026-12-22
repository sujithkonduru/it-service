import { useEffect, useRef, useState } from "react";
import ServiceCore from "./ServiceCore";
import Reveal from "./Reveal";
import "./HeroBoard.css";

// Change these names to your own services (keep 6, same order as SHAPES in ServiceCore.jsx)
const SERVICES = [
    { name: "Cloud", icon: "☁" },
    { name: "AI Solutions", icon: "✦" },
    { name: "Cyber Security", icon: "⛨" },
    { name: "Web Development", icon: "</>" },
    { name: "Mobile Apps", icon: "▯" },
    { name: "DevOps", icon: "∞" },
];

const WIDTH = 1200;
const HEIGHT = 580;

// Wires from the side cards to the center card
const LEFT_PATHS = [
    "M250 130 H300 L360 230 H430",
    "M250 290 H430",
    "M250 450 H300 L360 350 H430",
];
const RIGHT_PATHS = LEFT_PATHS.map((d) =>
    d.replace(/([MHL])(\d+)/g, (_, c, x) => `${c}${WIDTH - x}`)
);

function SideCard({ service, index, active, onSelect, style }) {
    return (
        <button
            type="button"
            onClick={() => onSelect(index)}
            aria-pressed={active}
            style={style}
            className={`board-card absolute h-[120px] w-[200px] p-4 text-left ${active ? "is-active" : ""}`}
        >
            <span className="flex items-center justify-between">
                <span className="flex h-9 min-w-14 items-center justify-center rounded bg-black/60 px-2 font-mono text-sm text-[#FFB17C]">
                    {service.icon}
                </span>
                <span className="led" />
            </span>
            <span className="mt-6 block font-mono text-xs uppercase tracking-wider text-zinc-300">
                {service.name}
            </span>
        </button>
    );
}

function CoreCard({ active, onSelect }) {
    const step = (n) => onSelect((active + n + SERVICES.length) % SERVICES.length);

    return (
        <div className="board-card core-card flex h-[440px] w-[340px] flex-col p-6">
            <span className="font-mono text-xs tracking-[0.3em] text-[#EB5C29]">▮▮▮</span>
            <h2 className="mt-2 font-mono text-3xl font-bold uppercase leading-tight text-white">
                The IT Service<br />Engine
            </h2>
            <div className="min-h-0 flex-1">
                <ServiceCore active={active} />
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/40 p-2">
                <button type="button" onClick={() => step(-1)} aria-label="Previous service" className="arrow">‹</button>
                <span className="flex-1 rounded bg-black py-2 text-center font-mono text-xs uppercase tracking-widest text-[#FFB17C]">
                    {SERVICES[active].name}
                </span>
                <button type="button" onClick={() => step(1)} aria-label="Next service" className="arrow">›</button>
            </div>
        </div>
    );
}

export default function HeroBoard() {
    const wrapRef = useRef(null);
    const [scale, setScale] = useState(1);
    const [wide, setWide] = useState(true);
    const [active, setActive] = useState(0);

    // Scale the whole board to fit the screen
    useEffect(() => {
        const observer = new ResizeObserver(([entry]) => {
            const width = entry.contentRect.width;
            setWide(width >= 700);
            setScale(Math.min(width / WIDTH, 1.25));
        });
        observer.observe(wrapRef.current);
        return () => observer.disconnect();
    }, []);

    // Change the service every 4 seconds (timer restarts after a click)
    useEffect(() => {
        const timer = setTimeout(() => setActive((a) => (a + 1) % SERVICES.length), 4000);
        return () => clearTimeout(timer);
    }, [active]);

    const card = (i, style) => (
        <SideCard key={i} index={i} service={SERVICES[i]} active={active === i} onSelect={setActive} style={style} />
    );

    return (
        <Reveal className="relative z-10 w-full">
            <div ref={wrapRef} className="mx-auto w-full max-w-[1500px]">
                {wide ? (
                    <div className="relative mx-auto" style={{ width: WIDTH * scale, height: HEIGHT * scale }}>
                        <div
                            className="board absolute left-0 top-0 origin-top-left"
                            style={{ width: WIDTH, height: HEIGHT, transform: `scale(${scale})` }}
                        >
                            <svg className="absolute inset-0" width={WIDTH} height={HEIGHT} fill="none" aria-hidden="true">
                                {[...LEFT_PATHS, ...RIGHT_PATHS].map((d, i) => (
                                    <g key={d}>
                                        {[-9, 0, 9].map((offset) => (
                                            <path key={offset} d={d} transform={`translate(0 ${offset})`} className="wire" />
                                        ))}
                                        <path d={d} className="pulse" style={{ animationDelay: `${i * -0.4}s` }} />
                                    </g>
                                ))}
                            </svg>

                            {[0, 1, 2].map((i) => card(i, { left: 50, top: 70 + i * 160 }))}
                            {[3, 4, 5].map((i) => card(i, { right: 50, top: 70 + (i - 3) * 160 }))}

                            <div className="absolute left-[430px] top-[55px]">
                                <CoreCard active={active} onSelect={setActive} />
                            </div>

                            <div className="slot absolute left-[440px] top-[515px] h-4 w-[320px]" />

                            {/* small board details */}
                            <div className="ticks absolute left-[330px] top-[40px]" />
                            <div className="ticks absolute right-[330px] top-[40px]" />
                            <div className="chips absolute left-[300px] top-[500px]"><i /><i /><i /></div>
                            <div className="chips absolute right-[300px] top-[500px]"><i /><i /><i /></div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-4">
                        <CoreCard active={active} onSelect={setActive} />
                    </div>
                )}
            </div>
        </Reveal>
    );
}