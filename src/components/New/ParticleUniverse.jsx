import React, { useEffect, useRef } from "react";

const COUNT = 700;
const COLORS = ["#55B1FC", "#2B53B4", "#FFFFFF"];

// Shapes are drawn with lines on a -1 to 1 grid
const box = (x, y, w, h) => [
    [x, y, x + w, y], [x + w, y, x + w, y + h],
    [x + w, y + h, x, y + h], [x, y + h, x, y],
];

const circle = (cx, cy, rx, ry = rx, steps = 32) =>
    Array.from({ length: steps }, (_, i) => {
        const a = (i / steps) * Math.PI * 2;
        const b = ((i + 1) / steps) * Math.PI * 2;
        return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, cx + Math.cos(b) * rx, cy + Math.sin(b) * ry];
    });

const nodes = [[0, -0.8], [0.8, -0.25], [0.5, 0.7], [-0.5, 0.7], [-0.8, -0.25]];

const shapes = {
    // browser window
    website: [...box(-0.9, -0.65, 1.8, 1.3), [-0.9, -0.38, 0.9, -0.38], ...box(-0.7, -0.18, 0.6, 0.62),
    [0.1, -0.1, 0.7, -0.1], [0.1, 0.15, 0.7, 0.15], [0.1, 0.4, 0.5, 0.4]],
    // phone
    mobile: [...box(-0.45, -0.9, 0.9, 1.8), ...box(-0.35, -0.68, 0.7, 1.28), [-0.12, 0.75, 0.12, 0.75]],
    // microchip
    iot: [...box(-0.5, -0.5, 1, 1), ...box(-0.22, -0.22, 0.44, 0.44),
    ...[-0.3, 0, 0.3].flatMap((p) => [[p, -0.5, p, -0.85], [p, 0.5, p, 0.85], [-0.5, p, -0.85, p], [0.5, p, 0.85, p]])],
    // connected nodes
    network: nodes.flatMap(([x, y], i) => {
        const [nx, ny] = nodes[(i + 1) % nodes.length];
        return [[x, y, nx, ny], [x, y, 0, 0], ...circle(x, y, 0.12, 0.12, 10)];
    }),
    // globe / neural sphere
    ai: [...circle(0, 0, 0.85), ...circle(0, 0, 0.35, 0.85), ...circle(0, 0, 0.85, 0.32)],
    // cube
    custom: [...box(-0.7, -0.35, 1.05, 1.05), ...box(-0.35, -0.7, 1.05, 1.05),
    [-0.7, -0.35, -0.35, -0.7], [0.35, -0.35, 0.7, -0.7], [0.35, 0.7, 0.7, 0.35], [-0.7, 0.7, -0.35, 0.35]],
};

// spread the particles evenly along the lines of a shape
function getPoints(lines) {
    const lengths = lines.map(([x1, y1, x2, y2]) => Math.hypot(x2 - x1, y2 - y1));
    const total = lengths.reduce((sum, l) => sum + l, 0);
    let line = 0;
    let passed = 0;

    return Array.from({ length: COUNT }, (_, i) => {
        const distance = (i / COUNT) * total;
        while (distance > passed + lengths[line]) passed += lengths[line++];
        const t = (distance - passed) / lengths[line];
        const [x1, y1, x2, y2] = lines[line];
        return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
    });
}

export default function ParticleUniverse({ formation }) {
    const canvasRef = useRef(null);
    const targetRef = useRef([]);
    const drawRef = useRef(() => { });

    useEffect(() => {
        targetRef.current = getPoints(shapes[formation] || shapes.ai);
        drawRef.current();
    }, [formation]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const particles = Array.from({ length: COUNT }, () => ({
            x: Math.random() * 2 - 1,
            y: Math.random() * 2 - 1,
            phase: Math.random() * Math.PI * 2,
            speed: 0.025 + Math.random() * 0.05,
        }));
        let frame;

        const draw = (time = 0) => {
            const { clientWidth: w, clientHeight: h } = canvas;
            const size = Math.min(w, h) * 0.3;
            ctx.clearRect(0, 0, w, h);

            particles.forEach((p, i) => {
                const [tx, ty] = targetRef.current[i] || [0, 0];
                const ease = still ? 1 : p.speed;
                p.x += (tx - p.x) * ease;
                p.y += (ty - p.y) * ease;
                const drift = still ? 0 : 0.015;

                ctx.fillStyle = COLORS[i % COLORS.length];
                ctx.beginPath();
                ctx.arc(
                    w / 2 + (p.x + Math.cos(time / 700 + p.phase) * drift) * size,
                    h * 0.45 + (p.y + Math.sin(time / 900 + p.phase) * drift) * size,
                    i % 9 === 0 ? 2 : 1.2,
                    0,
                    Math.PI * 2
                );
                ctx.fill();
            });
        };

        const loop = (time) => {
            draw(time);
            frame = requestAnimationFrame(loop);
        };

        // keep the canvas sharp on any screen size
        const observer = new ResizeObserver(() => {
            const ratio = window.devicePixelRatio || 1;
            canvas.width = canvas.clientWidth * ratio;
            canvas.height = canvas.clientHeight * ratio;
            ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
            draw();
        });
        observer.observe(canvas);

        if (still) drawRef.current = () => draw();
        else frame = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, []);

    return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}