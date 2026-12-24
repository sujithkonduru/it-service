import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
// import { Play, Pause, Maximize } from "lucide-react";
import { motion } from 'motion/react';
// import { While } from "three/examples/jsm/transpiler/AST.js";
import { Check } from 'lucide-react'


const SECONDS = 4;     // length of each scene
const COUNT = 7000;    // number of particles

/* ---------- icons: drawn on a 300x300 canvas, then turned into particles ---------- */
const line = (c, ...p) => {
    c.beginPath();
    c.moveTo(p[0], p[1]);
    for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
    c.stroke();
};
const rect = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const circle = (c, x, y, r, fill) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); fill ? c.fill() : c.stroke(); };
const oval = (c, x, y, rx, ry) => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.stroke(); };

const scenes = [
    {
        title: "Our IT Services", text: "Everything you need to take an idea to a working product.",
        draw: (c) => { circle(c, 150, 150, 120); oval(c, 150, 150, 55, 120); line(c, 30, 150, 270, 150); line(c, 48, 85, 252, 85); line(c, 48, 215, 252, 215); },
    },
    {
        title: "Website Development", text: "Fast, modern websites and business portals.",
        draw: (c) => { rect(c, 20, 45, 260, 210, 20); line(c, 20, 95, 280, 95);[50, 80, 110].forEach((x) => circle(c, x, 70, 8, true)); line(c, 110, 140, 70, 175, 110, 210); line(c, 190, 140, 230, 175, 190, 210); line(c, 168, 135, 132, 215); },
    },
    {
        title: "Mobile Applications", text: "Android, iOS and cross-platform apps.",
        draw: (c) => { rect(c, 80, 20, 140, 260, 28); line(c, 128, 45, 172, 45);[[105, 80], [160, 80], [105, 135], [160, 135]].forEach(([x, y]) => c.fillRect(x, y, 35, 35)); line(c, 110, 205, 190, 205); circle(c, 150, 250, 9, true); },
    },
    {
        title: "AI Agents and Automation", text: "Smart assistants that take care of repeat work.",
        draw: (c) => { rect(c, 75, 75, 150, 150, 24);[115, 150, 185].forEach((v) => { line(c, v, 30, v, 75); line(c, v, 225, v, 270); line(c, 30, v, 75, v); line(c, 225, v, 270, v); }); c.font = "bold 78px sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("AI", 150, 155); },
    },
    {
        title: "Database Management", text: "Organised, secure data that stays fast as you grow.",
        draw: (c) => { oval(c, 150, 70, 100, 35);[130, 190, 250].forEach((y) => { c.beginPath(); c.ellipse(150, y - 10, 100, 35, 0, 0, Math.PI); c.stroke(); }); line(c, 50, 70, 50, 240); line(c, 250, 70, 250, 240); },
    },
    {
        title: "Cloud Solutions", text: "Hosting, storage and deployment that scale with you.",
        draw: (c) => { c.beginPath(); c.moveTo(80, 220); c.bezierCurveTo(5, 220, 10, 120, 80, 125); c.bezierCurveTo(85, 45, 200, 40, 215, 115); c.bezierCurveTo(295, 105, 300, 220, 220, 220); c.closePath(); c.stroke(); line(c, 150, 195, 150, 125); line(c, 120, 155, 150, 123, 180, 155); },
    },
    {
        title: "Cyber Security", text: "Protection for your systems, networks and data.",
        draw: (c) => { c.beginPath(); c.moveTo(150, 20); c.quadraticCurveTo(205, 55, 260, 55); c.quadraticCurveTo(265, 215, 150, 280); c.quadraticCurveTo(35, 215, 40, 55); c.quadraticCurveTo(95, 55, 150, 20); c.stroke(); c.fillRect(105, 140, 90, 70); c.beginPath(); c.arc(150, 140, 30, Math.PI, 0); c.stroke(); },
    },
    {
        title: "Embedded Systems and IoT", text: "Connected devices, sensors and controllers.",
        draw: (c) => { circle(c, 150, 210, 18, true);[55, 100, 145].forEach((r) => { c.beginPath(); c.arc(150, 210, r, Math.PI * 1.22, Math.PI * 1.78); c.stroke(); }); rect(c, 70, 245, 160, 35, 10); },
    },
    {
        title: "Networking and Infrastructure", text: "Reliable networks and servers for your business.",
        draw: (c) => { const ends = [[50, 60], [250, 60], [50, 240], [250, 240]]; ends.forEach(([x, y]) => { line(c, 150, 150, x, y); circle(c, x, y, 26, true); }); circle(c, 150, 150, 42); circle(c, 150, 150, 14, true); line(c, 50, 60, 250, 60); line(c, 50, 240, 250, 240); },
    },
    {
        title: "Let's build yours", text: "Tell us about your project and we will find the right solution.",
        draw: (c) => { line(c, 40, 145, 265, 45, 190, 260, 145, 180, 40, 145); line(c, 145, 180, 265, 45); },
    },
];

// draw an icon, then pick random points from the painted pixels
function toPoints(draw) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 300;
    const c = canvas.getContext("2d", { willReadFrequently: true });
    c.strokeStyle = c.fillStyle = "#000";
    c.lineWidth = 13;
    c.lineCap = c.lineJoin = "round";
    draw(c);
    const pixels = c.getImageData(0, 0, 300, 300).data;
    const filled = [];
    for (let i = 0; i < 300 * 300; i++) if (pixels[i * 4 + 3] > 128) filled.push(i);

    const out = new Float32Array(COUNT * 3);
    for (let i = 0; i < COUNT; i++) {
        const p = filled[Math.floor(Math.random() * filled.length)];
        out[i * 3] = ((p % 300) + Math.random() - 150) / 55;
        out[i * 3 + 1] = (150 - Math.floor(p / 300) + Math.random()) / 55;
        out[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
    }
    return out;
}

const vertexShader = `
attribute vec3 from;
attribute float seed;
uniform float uMorph, uTime, uSize;
varying float vSeed;
void main() {
    vSeed = seed;
    float m = smoothstep(0.0, 1.0, clamp(uMorph * 1.5 - seed * 0.5, 0.0, 1.0));
    vec3 p = mix(from, position, m);
    float burst = sin(m * 3.14159);
    p += vec3(sin(seed * 91.0), cos(seed * 47.0), sin(seed * 23.0)) * burst * 1.4;
    p.xy += vec2(sin(uTime * 2.0 + seed * 60.0), cos(uTime * 1.7 + seed * 40.0)) * 0.015;
    vec4 view = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * view;
    gl_PointSize = uSize * (0.6 + seed * 0.8) / -view.z;
}`;

const fragmentShader = `
varying float vSeed;
void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    vec3 color = mix(vec3(0.169, 0.325, 0.706), vec3(0.333, 0.694, 0.988), vSeed);
    gl_FragColor = vec4(color, smoothstep(0.5, 0.3, d));
}`;

export default function ServicesFilm() {
    const pageRef = useRef(null);
    const mountRef = useRef(null);
    const barRef = useRef(null);
    const clock = useRef({ index: 0, time: 0, playing: true });
    const [index, setIndex] = useState(0);
    const [playing, setPlaying] = useState(true);

    const go = (i) => {
        clock.current.index = (i + scenes.length) % scenes.length;
        clock.current.time = 0;
        setIndex(clock.current.index);
    };
    const toggle = () => {
        clock.current.playing = !clock.current.playing;
        setPlaying(clock.current.playing);
    };

    // keyboard: space = play/pause, arrows = previous/next
    useEffect(() => {
        const onKey = (e) => {
            if (e.target.closest("button, input, textarea")) return;
            if (e.code === "Space") { e.preventDefault(); toggle(); }
            if (e.code === "ArrowRight") go(clock.current.index + 1);
            if (e.code === "ArrowLeft") go(clock.current.index - 1);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    useEffect(() => {
        const mount = mountRef.current;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduce) { clock.current.playing = false; setPlaying(false); }

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        mount.appendChild(renderer.domElement);
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);

        const shapes = scenes.map((s) => toPoints(s.draw));
        // first frame: particles fly in from all around
        const start = new Float32Array(COUNT * 3).map(() => (Math.random() - 0.5) * 14);
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("from", new THREE.BufferAttribute(start, 3));
        geometry.setAttribute("position", new THREE.BufferAttribute(shapes[0].slice(), 3));
        geometry.setAttribute("seed", new THREE.BufferAttribute(new Float32Array(COUNT).map(Math.random), 1));
        const material = new THREE.ShaderMaterial({
            vertexShader, fragmentShader, transparent: true, depthWrite: false,
            uniforms: { uMorph: { value: 0 }, uTime: { value: 0 }, uSize: { value: 1 } },
        });
        const particles = new THREE.Points(geometry, material);
        particles.frustumCulled = false;
        scene.add(particles);

        const resize = () => {
            const { clientWidth: w, clientHeight: h } = mount;
            if (!w || !h) return;
            renderer.setSize(w, h);
            camera.aspect = w / h;
            camera.position.z = 9.2 / Math.min(1, camera.aspect);
            camera.updateProjectionMatrix();
            // particle size follows the screen size
            material.uniforms.uSize.value = Math.min(w, h) * renderer.getPixelRatio() * 0.065;
        };
        const observer = new ResizeObserver(resize);
        observer.observe(mount);
        resize();

        let shown = 0;
        let morph = 0;
        let last = performance.now();
        renderer.setAnimationLoop((now) => {
            const delta = Math.min(Math.max(now - last, 0) / 1000, 0.1);
            last = now;
            const state = clock.current;

            if (state.playing) {
                state.time += delta;
                if (state.time >= SECONDS) {
                    state.index = (state.index + 1) % scenes.length;
                    state.time = 0;
                    setIndex(state.index);
                }
                material.uniforms.uTime.value += delta;
            }

            if (state.index !== shown) {
                shown = state.index;
                geometry.attributes.from.array.set(geometry.attributes.position.array);
                geometry.attributes.position.array.set(shapes[shown]);
                geometry.attributes.from.needsUpdate = true;
                geometry.attributes.position.needsUpdate = true;
                morph = 0;
            }
            morph = reduce ? 1 : Math.min(1, morph + delta / 1.4);
            material.uniforms.uMorph.value = morph;

            const t = material.uniforms.uTime.value;
            particles.rotation.y = reduce ? 0 : Math.sin(t * 0.6) * 0.35;
            if (barRef.current) barRef.current.style.transform = `scaleX(${(state.index + state.time / SECONDS) / scenes.length})`;
            renderer.render(scene, camera);
        });

        return () => {
            renderer.setAnimationLoop(null);
            observer.disconnect();
            geometry.dispose();
            material.dispose();
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, []);

    const current = scenes[index];

    const reveal = (dealy = 0) => ({
        initial: { opacity: 0, y: 50 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.7, dealy, ease: [0.22, 1, 0.39, 1] }
    })

    return (
        <>
            <section className="w-full py-[80px] px-[70px]">
                <div className="flex justify-center items-center flex-col">
                    <motion.div {...reveal()} className='flex items-center gap-2 py-2 pl-2 pr-3 bg-[#E8F0FC] rounded-full text-[0.9rem] font-semibold'>
                        <div className='w-[35px] h-[35px] bg-gradient-to-r from-[#2B53B4] to-[#55B1FC] rounded-full flex justify-center items-center'>
                            <Check className='w-4 h-4 text-white' strokeWidth={3} />
                        </div>
                        <span>What We<span className='text-[#2B53B4]'>Build</span></span>
                    </motion.div>

                    <motion.h1 {...reveal(0.1)} className='mt-8 text-3xl sm:text-5xl xl:text-6xl text-center font-semibold'>
                        Turning Ideas{" "} <span className='text-[#2B53B4] animate-pulse motion-reduce:animate-none'>into Intelligence</span>
                    </motion.h1>
                    <motion.p {...reveal(0.2)} className='mt-6 max-w-[500px] text-center text-[#6B6B6B]'>
                        We build intelligent software, AI-powered products and dependable digital infrastructure.
                    </motion.p>
                </div>

                <main ref={pageRef} className="flex h-svh min-h-[520px] flex-col bg-white text-[#0B1224]">
                    <style>{`@keyframes film-in { from { opacity: 0; transform: translateY(18px); filter: blur(8px) } }`}</style>

                    <div ref={mountRef} aria-hidden="true" className="min-h-0 flex-1 overflow-hidden" />

                    <div key={index} className="px-4 text-center motion-safe:animate-[film-in_.8s_ease_both]">
                        <h1 className="text-2xl font-semibold text-[#2B53B4] sm:text-5xl">{current.title}</h1>
                        <p className="mx-auto mt-3 min-h-[48px] max-w-[560px] text-sm text-[#6B6B6B] sm:text-lg">{current.text}</p>
                    </div>

                    <div className="mx-auto mb-5 mt-4 w-full max-w-[900px] px-4">
                        <div className="h-1 overflow-hidden rounded-full bg-[#E8F0FC]">
                            <div ref={barRef} style={{ transform: "scaleX(0)" }} className="h-full origin-left bg-gradient-to-r from-[#2B53B4] to-[#55B1FC]" />
                        </div>
                        <div className="mt-3 flex items-center justify-center gap-3">
                            {/* <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#2B53B4] text-white">
                                {playing ? <Pause size={18} /> : <Play size={18} />}
                            </button> */}
                            <div className="flex flex-wrap justify-center">
                                {scenes.map((s, i) => (
                                    <button key={s.title} type="button" onClick={() => go(i)} aria-label={s.title} aria-current={i === index} className="cursor-pointer p-1 sm:p-2">
                                        <span className={`block h-2 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-[#2B53B4]" : "w-2 bg-[#C5D6F5]"}`} />
                                    </button>
                                ))}
                            </div>
                            {/* <button
                                type="button"
                                aria-label="Full screen"
                                onClick={() => (document.fullscreenElement ? document.exitFullscreen() : pageRef.current.requestFullscreen?.())}
                                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#E8F0FC] text-[#2B53B4]"
                            >
                                <Maximize size={18} />
                            </button> */}
                        </div>
                    </div>
                </main>
            </section>
        </>
    );
}