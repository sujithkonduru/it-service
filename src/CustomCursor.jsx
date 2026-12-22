import { useEffect, useRef, useState } from "react";

// over these, the trail hides and the normal cursor comes back
const CLICKABLE = 'a, button, input, textarea, select, label, summary, [role="button"]';

// rainbow stripes in ONE colour: dark to light shades of orange
const SHADES = ["#8a2f10", "#c4461a", "#eb5c29", "#ff8a50", "#ffc9a3"];
const STRIPE = 4;   // thickness of each stripe
const LIFE = 450;   // how long the tail stays (ms). Bigger = longer tail

const styles = `
  html.custom-cursor *:not(:is(${CLICKABLE}), :is(${CLICKABLE}) *) { cursor: none !important; }
`;

export default function CustomCursor() {
    const canvasRef = useRef(null);
    const [enabled, setEnabled] = useState(false); // mouse devices only

    useEffect(() => {
        const query = window.matchMedia("(hover: hover) and (pointer: fine)");
        const update = () => setEnabled(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);

    useEffect(() => {
        if (!enabled) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        const root = document.documentElement;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        root.classList.add("custom-cursor");

        let points = [];
        let mouse = null;
        let frame;

        const resize = () => {
            const ratio = window.devicePixelRatio || 1;
            canvas.width = window.innerWidth * ratio;
            canvas.height = window.innerHeight * ratio;
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        };

        const move = (event) => {
            if (event.target.closest?.(CLICKABLE)) {
                mouse = null;
                points = [];
                return;
            }
            mouse = { x: event.clientX, y: event.clientY };
            if (!reduced) points.push({ ...mouse, time: performance.now() });
        };
        const leave = () => { mouse = null; points = []; };

        const draw = () => {
            const now = performance.now();
            points = points.filter((point) => now - point.time < LIFE);
            ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

            // direction across the path at every point, so stripes sit side by side
            const normals = points.map((point, i) => {
                const before = points[Math.max(i - 2, 0)];
                const after = points[Math.min(i + 2, points.length - 1)];
                const dx = after.x - before.x;
                const dy = after.y - before.y;
                const length = Math.hypot(dx, dy) || 1;
                return { x: -dy / length, y: dx / length };
            });

            SHADES.forEach((shade, stripe) => {
                ctx.strokeStyle = shade;
                for (let i = 1; i < points.length; i++) {
                    const fresh = 1 - (now - points[i].time) / LIFE; // 1 = new, 0 = gone
                    const offset = (stripe - (SHADES.length - 1) / 2) * STRIPE * fresh;
                    ctx.globalAlpha = fresh;
                    ctx.lineWidth = STRIPE * fresh + 0.5;
                    ctx.lineCap = "round";
                    ctx.beginPath();
                    ctx.moveTo(points[i - 1].x + normals[i - 1].x * offset, points[i - 1].y + normals[i - 1].y * offset);
                    ctx.lineTo(points[i].x + normals[i].x * offset, points[i].y + normals[i].y * offset);
                    ctx.stroke();
                }
            });

            // glowing dot at the tip
            ctx.globalAlpha = 1;
            if (mouse) {
                ctx.fillStyle = "#ff8a50";
                ctx.shadowColor = "#eb5c29";
                ctx.shadowBlur = 16;
                ctx.beginPath();
                ctx.arc(mouse.x, mouse.y, 6, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0;
            }

            frame = requestAnimationFrame(draw);
        };

        resize();
        draw();
        window.addEventListener("resize", resize);
        window.addEventListener("pointermove", move);
        root.addEventListener("pointerleave", leave);

        return () => {
            cancelAnimationFrame(frame);
            root.classList.remove("custom-cursor");
            window.removeEventListener("resize", resize);
            window.removeEventListener("pointermove", move);
            root.removeEventListener("pointerleave", leave);
        };
    }, [enabled]);

    if (!enabled) return null;

    return (
        <>
            <style>{styles}</style>
            <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[10000] h-screen w-screen" />
        </>
    );
}