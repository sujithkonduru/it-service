// import { useEffect, useRef, useState } from "react";
// import { AnimatePresence, motion, useReducedMotion } from "motion/react";
// import * as THREE from "three";
// import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
// import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// const SECONDS = 4; // time each model stays on screen
// const ORANGE = 0xeb5c29;

// const slides = [
//     { label: "Website", title: "Websites that perform.", text: "Fast, modern web applications and business portals." },
//     { label: "Mobile", title: "Apps in every pocket.", text: "Android, iOS and cross-platform applications." },
//     { label: "Database", title: "Data you can rely on.", text: "Organised records and dependable infrastructure." },
// ];

// function drawTerminal(ctx, w, h, t) {
//     const lines = ["Disk boot ... OK", "Memory check ... OK", "Loading website ... OK", "", "> build complete", "> pages: ready", "> status: online", "", '>> echo "Engineering what\'s next"', "Engineering what's next"];
//     const glow = ctx.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w * 0.65);
//     glow.addColorStop(0, "#1c100b");
//     glow.addColorStop(1, "#4a1d0c");
//     ctx.fillStyle = glow;
//     ctx.fillRect(0, 0, w, h);

//     ctx.font = "24px monospace";
//     ctx.fillStyle = "#ffb17c";
//     let letters = Math.floor(t * 75);
//     lines.forEach((line, i) => {
//         if (letters < 0) return;
//         const part = line.slice(0, letters);
//         ctx.fillText(part, 34, 56 + i * 34);
//         if (letters <= line.length && t % 0.6 < 0.4) ctx.fillRect(38 + ctx.measureText(part).width, 38 + i * 34, 12, 22);
//         letters -= line.length + 1;
//     });
// }

// function drawPhone(ctx, w, h, t) {
//     ctx.fillStyle = "#0f0f12";
//     ctx.fillRect(0, 0, w, h);
//     const box = (x, y, bw, bh, color, r = 24) => {
//         ctx.fillStyle = color;
//         ctx.beginPath();
//         ctx.roundRect(x, y, bw, bh, r);
//         ctx.fill();
//     };
//     const slide = (delay) => (1 - Math.min(1, Math.max(0, (t - delay) * 2.5))) ** 3 * w;

//     ctx.fillStyle = "#ffffff";
//     ctx.font = "bold 40px sans-serif";
//     ctx.fillText("Stackenzo", 36, 110);
//     box(w - 90, 74, 52, 52, "#eb5c29", 26);

//     const card = slide(0.2);
//     box(30 + card, 160, w - 60, 230, "#eb5c29");
//     ctx.fillStyle = "#ffffff";
//     ctx.font = "24px sans-serif";
//     ctx.fillText("Project progress", 58 + card, 210);
//     for (let i = 0; i < 7; i++) {
//         const height = (35 + ((i * 37) % 90)) * Math.min(1, Math.max(0, t - 0.4 - i * 0.08) * 1.5);
//         box(60 + card + i * 52, 360 - height, 30, height, "#ffe0c7", 8);
//     }

//     ["Dashboard", "Messages", "Payments", "Reports"].forEach((name, i) => {
//         const x = slide(0.45 + i * 0.15);
//         const y = 420 + i * 108;
//         box(30 + x, y, w - 60, 90, "#1d1d22");
//         box(50 + x, y + 20, 50, 50, "#eb5c29", 14);
//         ctx.fillStyle = "#ffffff";
//         ctx.font = "26px sans-serif";
//         ctx.fillText(name, 122 + x, y + 54);
//     });
// }

// function screenTexture(width, height, draw) {
//     const canvas = document.createElement("canvas");
//     canvas.width = width;
//     canvas.height = height;
//     const ctx = canvas.getContext("2d");
//     const texture = new THREE.CanvasTexture(canvas);
//     texture.colorSpace = THREE.SRGBColorSpace;
//     return {
//         texture,
//         update(t) {
//             draw(ctx, width, height, t);
//             texture.needsUpdate = true;
//         },
//     };
// }

// function Showcase3D({ active }) {
//     const hostRef = useRef(null);
//     const activeRef = useRef(active);
//     activeRef.current = active;

//     useEffect(() => {
//         const host = hostRef.current;
//         let renderer;
//         try {
//             renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
//         } catch {
//             return; // no 3D on this device; the text still shows
//         }
//         const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//         renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
//         host.appendChild(renderer.domElement);
//         renderer.domElement.style.display = "block";

//         const scene = new THREE.Scene();
//         const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
//         const pmrem = new THREE.PMREMGenerator(renderer);
//         const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
//         scene.environment = environment.texture;
//         scene.environmentIntensity = 0.45;
//         const key = new THREE.DirectionalLight(0xffffff, 1.5);
//         key.position.set(3, 5, 6);
//         const rim = new THREE.PointLight(ORANGE, 45);
//         rim.position.set(-4, 2, -1);
//         const fill = new THREE.PointLight(ORANGE, 15);
//         fill.position.set(4, -1, 3);
//         scene.add(key, rim, fill);

//         const casing = new THREE.MeshStandardMaterial({ color: 0xd8d2cc, metalness: 0.15, roughness: 0.45 });
//         const dark = new THREE.MeshStandardMaterial({ color: 0x1b1c21, metalness: 0.7, roughness: 0.35 });
//         const orange = new THREE.MeshStandardMaterial({ color: ORANGE, metalness: 0.4, roughness: 0.3 });
//         const glow = new THREE.MeshBasicMaterial({ color: 0xff7a3d, toneMapped: false });

//         const add = (parent, geometry, material, x = 0, y = 0, z = 0) => {
//             const mesh = new THREE.Mesh(geometry, material);
//             mesh.position.set(x, y, z);
//             parent.add(mesh);
//             return mesh;
//         };
//         const box = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 5, r);

//         const terminal = screenTexture(640, 420, drawTerminal);
//         const phoneScreen = screenTexture(450, 900, drawPhone);
//         const screenMaterial = (screen) => new THREE.MeshBasicMaterial({ map: screen.texture, toneMapped: false });

//         // ---------- 1. retro computer ----------
//         const computer = new THREE.Group();
//         add(computer, box(3.3, 2.5, 1.4, 0.22), casing, 0, 0.45, 0);
//         add(computer, box(2.5, 1.5, 1, 0.2), casing, 0, 0.45, -0.95);
//         add(computer, box(2.85, 1.95, 0.16, 0.07), dark, 0, 0.55, 0.68);
//         add(computer, new THREE.PlaneGeometry(2.6, 1.7), screenMaterial(terminal), 0, 0.55, 0.77);
//         add(computer, box(0.5, 0.08, 0.06, 0.02), orange, -1.2, -0.62, 0.71);
//         add(computer, new THREE.SphereGeometry(0.045, 16, 16), glow, 1.35, -0.62, 0.72);
//         [0.7, 1.0].forEach((x) => (add(computer, new THREE.CylinderGeometry(0.09, 0.09, 0.1, 32), dark, x, -0.62, 0.72).rotation.x = Math.PI / 2));
//         add(computer, box(1.1, 0.3, 0.9, 0.08), dark, 0, -0.95, -0.1);
//         const keyboard = new THREE.Group();
//         keyboard.position.set(0, -1.3, 1.15);
//         keyboard.rotation.x = 0.16;
//         computer.add(keyboard);
//         add(keyboard, box(3.1, 0.18, 1.05, 0.08), casing);
//         const keyShape = box(0.19, 0.1, 0.17, 0.03);
//         for (let row = 0; row < 4; row++)
//             for (let col = 0; col < 12; col++)
//                 add(keyboard, keyShape, row === 3 && col > 3 && col < 8 ? orange : dark, -1.3 + col * 0.236, 0.11, -0.33 + row * 0.22);

//         // ---------- 2. phone ----------
//         const phone = new THREE.Group();
//         add(phone, box(1.78, 3.55, 0.2, 0.09), dark);
//         add(phone, box(1.82, 3.59, 0.1, 0.05), orange, 0, 0, -0.03);
//         add(phone, new THREE.PlaneGeometry(1.62, 3.24), screenMaterial(phoneScreen), 0, 0, 0.11);
//         add(phone, box(0.5, 0.13, 0.03, 0.014), dark, 0, 1.49, 0.125);
//         [0.5, -0.1].forEach((y) => add(phone, box(0.06, 0.45, 0.08, 0.02), orange, 0.92, y, 0));

//         // ---------- 3. database ----------
//         const database = new THREE.Group();
//         const disks = [-0.95, 0, 0.95].map((y) => {
//             const disk = new THREE.Group();
//             disk.position.y = y;
//             database.add(disk);
//             add(disk, new THREE.CylinderGeometry(1.25, 1.25, 0.7, 64), casing);
//             add(disk, new THREE.CylinderGeometry(1.1, 1.1, 0.04, 64), dark, 0, 0.36, 0);
//             add(disk, new THREE.TorusGeometry(1.26, 0.035, 12, 100), glow, 0, -0.22, 0).rotation.x = Math.PI / 2;
//             [-0.5, -0.25, 0].forEach((angle) => add(disk, new THREE.SphereGeometry(0.06, 12, 12), glow, Math.sin(angle) * 1.26, 0.08, Math.cos(angle) * 1.26));
//             return disk;
//         });
//         const bit = box(0.11, 0.11, 0.11, 0.02);
//         const bits = Array.from({ length: 24 }, () => add(database, bit, glow));

//         const models = [computer, phone, database];
//         const shown = [0, 0, 0]; // 0 = hidden, 1 = fully visible
//         models.forEach((model) => {
//             model.visible = false;
//             scene.add(model);
//         });

//         // ---------- floor rings and dust ----------
//         [1.7, 2.2, 2.7].forEach((radius, i) => {
//             const material = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0.4 - i * 0.12 });
//             add(scene, new THREE.TorusGeometry(radius, 0.01, 8, 160), material, 0, -2, 0).rotation.x = Math.PI / 2;
//         });
//         const points = new Float32Array(250 * 3).map(() => (Math.random() - 0.5) * 11);
//         const dustGeometry = new THREE.BufferGeometry();
//         dustGeometry.setAttribute("position", new THREE.BufferAttribute(points, 3));
//         const dust = new THREE.Points(dustGeometry, new THREE.PointsMaterial({ color: ORANGE, size: 0.03, transparent: true, opacity: 0.6 }));
//         dust.position.z = -4;
//         scene.add(dust);

//         const pointer = { x: 0, y: 0 };
//         const onMove = (event) => {
//             const rect = host.getBoundingClientRect();
//             pointer.x = THREE.MathUtils.clamp((event.clientX - rect.left) / rect.width - 0.5, -0.8, 0.8);
//             pointer.y = THREE.MathUtils.clamp((event.clientY - rect.top) / rect.height - 0.5, -0.8, 0.8);
//         };
//         window.addEventListener("pointermove", onMove);

//         const timer = new THREE.Timer();
//         let current = -1;
//         let since = 0;

//         const draw = () => {
//             timer.update();
//             const delta = Math.min(timer.getDelta(), 0.1);
//             const time = reduced ? 0 : timer.getElapsed();
//             if (current !== activeRef.current) {
//                 current = activeRef.current;
//                 since = 0;
//             }
//             since += delta;

//             models.forEach((model, i) => {
//                 // the old model leaves before the new one arrives
//                 const others = shown.some((value, j) => j !== i && value > 0.05);
//                 const target = i === current && !others ? 1 : 0;
//                 shown[i] = reduced ? Number(i === current) : THREE.MathUtils.damp(shown[i], target, 9, delta);
//                 model.visible = shown[i] > 0.02;
//                 model.scale.setScalar(Math.max(shown[i], 0.001));
//                 model.rotation.y = (1 - shown[i]) * (i === current ? -2.5 : 2.5) + Math.sin(time * 0.7) * 0.22 + pointer.x * 0.6;
//                 model.rotation.x = 0.06 + pointer.y * 0.25;
//                 model.position.y = Math.sin(time * 1.5) * 0.07;
//             });

//             const screenTime = reduced ? 20 : since;
//             if (current === 0) terminal.update(screenTime);
//             if (current === 1) phoneScreen.update(screenTime);
//             disks.forEach((disk, i) => (disk.position.y = (i - 1) * 0.95 + Math.sin(time * 2.4 - i) * 0.07));
//             bits.forEach((cube, i) => {
//                 const rise = (time * 0.35 + i / bits.length) % 1;
//                 const angle = i * 2.4 + time * 0.6;
//                 cube.position.set(Math.cos(angle) * 1.75, -1.6 + rise * 3.2, Math.sin(angle) * 1.75);
//                 cube.rotation.set(time + i, time, 0);
//                 cube.scale.setScalar(Math.sin(rise * Math.PI));
//             });
//             dust.rotation.y = time * 0.03;
//             renderer.render(scene, camera);
//         };

//         const resize = () => {
//             const { clientWidth: width, clientHeight: height } = host;
//             if (!width || !height) return;
//             renderer.setSize(width, height);
//             camera.aspect = width / height;
//             camera.position.set(0, 0.5, Math.max(10, 9.4 / camera.aspect)); // fits narrow screens
//             camera.lookAt(0, -0.15, 0);
//             camera.updateProjectionMatrix();
//             draw();
//         };
//         const resizer = new ResizeObserver(resize);
//         resizer.observe(host);
//         const visibility = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? draw : null));
//         visibility.observe(host);

//         return () => {
//             renderer.setAnimationLoop(null);
//             resizer.disconnect();
//             visibility.disconnect();
//             window.removeEventListener("pointermove", onMove);
//             scene.traverse((object) => {
//                 object.geometry?.dispose();
//                 object.material?.dispose();
//             });
//             terminal.texture.dispose();
//             phoneScreen.texture.dispose();
//             environment.dispose();
//             pmrem.dispose();
//             renderer.dispose();
//             renderer.domElement.remove();
//         };
//     }, []);

//     return <div ref={hostRef} aria-hidden="true" className="absolute inset-0" />;
// }

// export default function TechShowcase() {
//     const [active, setActive] = useState(0);
//     const reduced = useReducedMotion();

//     // next model every few seconds; clicking a button restarts the timer
//     useEffect(() => {
//         if (reduced) return;
//         const timer = setTimeout(() => setActive((active + 1) % slides.length), SECONDS * 1000);
//         return () => clearTimeout(timer);
//     }, [active, reduced]);

//     const slide = slides[active];

//     return (
//         <section className="relative overflow-hidden bg-[#0B0B0D] px-4 py-14 text-white sm:px-8 sm:py-20">
//             <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EB5C29]/15 blur-[130px]" />

//             <div className="relative mx-auto max-w-5xl text-center">
//                 <div className="min-h-[150px] sm:min-h-[140px]">
//                     <AnimatePresence mode="wait">
//                         <motion.div
//                             key={active}
//                             initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
//                             animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
//                             exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
//                             transition={{ duration: 0.35 }}
//                         >
//                             <div className="flex justify-center items-center text-center gap-3">
//                                 <span className="h-px w-10 bg-[#EB5C29]" />
//                                 <span className="text-xs text-center font-semibold tracking-[0.35em] text-[#EB5C29]">{slide.label}</span>
//                             </div>
//                             <h2 className="mt-3 text-7xl font-bold">{slide.title}</h2>
//                             <p className="mt-3 text-sm text-white/55 sm:text-base">{slide.text}</p>
//                         </motion.div>
//                     </AnimatePresence>
//                 </div>

//                 <div className="relative h-[360px] sm:h-[500px] lg:h-[560px]">
//                     <Showcase3D active={active} />
//                 </div>

//                 <div className="mx-auto mt-4 grid max-w-md grid-cols-3 gap-2 sm:gap-3">
//                     {slides.map((item, i) => (
//                         <button
//                             key={item.label}
//                             type="button"
//                             onClick={() => setActive(i)}
//                             aria-pressed={i === active}
//                             className={`relative cursor-pointer overflow-hidden rounded-full border py-3 text-xs font-semibold transition-colors sm:text-sm ${i === active ? "border-[#EB5C29] text-white" : "border-white/10 text-white/50 hover:text-white"
//                                 }`}
//                         >
//                             {i === active && (
//                                 <motion.span
//                                     key={active}
//                                     initial={{ scaleX: reduced ? 1 : 0 }}
//                                     animate={{ scaleX: 1 }}
//                                     transition={{ duration: SECONDS, ease: "linear" }}
//                                     className="absolute inset-0 origin-left bg-[#EB5C29]/40"
//                                 />
//                             )}
//                             <span className="relative">{item.label}</span>
//                         </button>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }



import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const SECONDS = 4; // time each model stays on screen
const BLUE = 0x2b53b4;
const SKY = 0x55b1fc;

const slides = [
    { label: "Website", title: "Websites that perform.", text: "Fast, modern web applications and business portals." },
    { label: "Mobile", title: "Apps in every pocket.", text: "Android, iOS and cross-platform applications." },
    { label: "Database", title: "Data you can rely on.", text: "Organised records and dependable infrastructure." },
];

// ---------- things drawn on the screens ----------
function drawTerminal(ctx, w, h, t) {
    const lines = ["Disk boot ... OK", "Memory check ... OK", "Loading website ... OK", "", "> build complete", "> pages: ready", "> status: online", "", '>> echo "Engineering what\'s next"', "Engineering what's next"];
    const glow = ctx.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w * 0.65);
    glow.addColorStop(0, "#0b1224");
    glow.addColorStop(1, "#14306b");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);

    ctx.font = "24px monospace";
    ctx.fillStyle = "#9fd4ff";
    let letters = Math.floor(t * 75); // typing speed
    lines.forEach((line, i) => {
        if (letters < 0) return;
        const part = line.slice(0, letters);
        ctx.fillText(part, 34, 56 + i * 34);
        if (letters <= line.length && t % 0.6 < 0.4) ctx.fillRect(38 + ctx.measureText(part).width, 38 + i * 34, 12, 22);
        letters -= line.length + 1;
    });
}

function drawPhone(ctx, w, h, t) {
    ctx.fillStyle = "#0a1020";
    ctx.fillRect(0, 0, w, h);
    const box = (x, y, bw, bh, color, r = 24) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(x, y, bw, bh, r);
        ctx.fill();
    };
    const slide = (delay) => (1 - Math.min(1, Math.max(0, (t - delay) * 2.5))) ** 3 * w;

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 40px sans-serif";
    ctx.fillText("Stackenzo", 36, 110);
    box(w - 90, 74, 52, 52, "#2b53b4", 26);

    const card = slide(0.2);
    box(30 + card, 160, w - 60, 230, "#2b53b4");
    ctx.fillStyle = "#ffffff";
    ctx.font = "24px sans-serif";
    ctx.fillText("Project progress", 58 + card, 210);
    for (let i = 0; i < 7; i++) {
        const height = (35 + ((i * 37) % 90)) * Math.min(1, Math.max(0, t - 0.4 - i * 0.08) * 1.5);
        box(60 + card + i * 52, 360 - height, 30, height, "#d6ecff", 8);
    }

    ["Dashboard", "Messages", "Payments", "Reports"].forEach((name, i) => {
        const x = slide(0.45 + i * 0.15);
        const y = 420 + i * 108;
        box(30 + x, y, w - 60, 90, "#161f36");
        box(50 + x, y + 20, 50, 50, "#2b53b4", 14);
        ctx.fillStyle = "#ffffff";
        ctx.font = "26px sans-serif";
        ctx.fillText(name, 122 + x, y + 54);
    });
}

function screenTexture(width, height, draw) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return {
        texture,
        update(t) {
            draw(ctx, width, height, t);
            texture.needsUpdate = true;
        },
    };
}

function Showcase3D({ active }) {
    const hostRef = useRef(null);
    const activeRef = useRef(active);
    activeRef.current = active;

    useEffect(() => {
        const host = hostRef.current;
        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        } catch {
            return; // no 3D on this device; the text still shows
        }
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        host.appendChild(renderer.domElement);
        renderer.domElement.style.display = "block";

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
        const pmrem = new THREE.PMREMGenerator(renderer);
        const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
        scene.environment = environment.texture;
        scene.environmentIntensity = 0.45;
        const key = new THREE.DirectionalLight(0xffffff, 1.5);
        key.position.set(3, 5, 6);
        const rim = new THREE.PointLight(SKY, 45);
        rim.position.set(-4, 2, -1);
        const fill = new THREE.PointLight(SKY, 15);
        fill.position.set(4, -1, 3);
        scene.add(key, rim, fill);

        const casing = new THREE.MeshStandardMaterial({ color: 0xdbe3f0, metalness: 0.15, roughness: 0.45 });
        const dark = new THREE.MeshStandardMaterial({ color: 0x1b1c21, metalness: 0.7, roughness: 0.35 });
        const accent = new THREE.MeshStandardMaterial({ color: BLUE, metalness: 0.4, roughness: 0.3 });
        const glow = new THREE.MeshBasicMaterial({ color: SKY, toneMapped: false });

        const add = (parent, geometry, material, x = 0, y = 0, z = 0) => {
            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(x, y, z);
            parent.add(mesh);
            return mesh;
        };
        const box = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 5, r);

        const terminal = screenTexture(640, 420, drawTerminal);
        const phoneScreen = screenTexture(450, 900, drawPhone);
        const screenMaterial = (screen) => new THREE.MeshBasicMaterial({ map: screen.texture, toneMapped: false });

        // ---------- 1. retro computer ----------
        const computer = new THREE.Group();
        add(computer, box(3.3, 2.5, 1.4, 0.22), casing, 0, 0.45, 0);
        add(computer, box(2.5, 1.5, 1, 0.2), casing, 0, 0.45, -0.95);
        add(computer, box(2.85, 1.95, 0.16, 0.07), dark, 0, 0.55, 0.68);
        add(computer, new THREE.PlaneGeometry(2.6, 1.7), screenMaterial(terminal), 0, 0.55, 0.77);
        add(computer, box(0.5, 0.08, 0.06, 0.02), accent, -1.2, -0.62, 0.71);
        add(computer, new THREE.SphereGeometry(0.045, 16, 16), glow, 1.35, -0.62, 0.72);
        [0.7, 1.0].forEach((x) => (add(computer, new THREE.CylinderGeometry(0.09, 0.09, 0.1, 32), dark, x, -0.62, 0.72).rotation.x = Math.PI / 2));
        add(computer, box(1.1, 0.3, 0.9, 0.08), dark, 0, -0.95, -0.1);
        const keyboard = new THREE.Group();
        keyboard.position.set(0, -1.3, 1.15);
        keyboard.rotation.x = 0.16;
        computer.add(keyboard);
        add(keyboard, box(3.1, 0.18, 1.05, 0.08), casing);
        const keyShape = box(0.19, 0.1, 0.17, 0.03);
        for (let row = 0; row < 4; row++)
            for (let col = 0; col < 12; col++)
                add(keyboard, keyShape, row === 3 && col > 3 && col < 8 ? accent : dark, -1.3 + col * 0.236, 0.11, -0.33 + row * 0.22);

        // ---------- 2. phone ----------
        const phone = new THREE.Group();
        add(phone, box(1.78, 3.55, 0.2, 0.09), dark);
        add(phone, box(1.82, 3.59, 0.1, 0.05), accent, 0, 0, -0.03);
        add(phone, new THREE.PlaneGeometry(1.62, 3.24), screenMaterial(phoneScreen), 0, 0, 0.11);
        add(phone, box(0.5, 0.13, 0.03, 0.014), dark, 0, 1.49, 0.125);
        [0.5, -0.1].forEach((y) => add(phone, box(0.06, 0.45, 0.08, 0.02), accent, 0.92, y, 0));

        // ---------- 3. database ----------
        const database = new THREE.Group();
        const disks = [-0.95, 0, 0.95].map((y) => {
            const disk = new THREE.Group();
            disk.position.y = y;
            database.add(disk);
            add(disk, new THREE.CylinderGeometry(1.25, 1.25, 0.7, 64), casing);
            add(disk, new THREE.CylinderGeometry(1.1, 1.1, 0.04, 64), dark, 0, 0.36, 0);
            add(disk, new THREE.TorusGeometry(1.26, 0.035, 12, 100), glow, 0, -0.22, 0).rotation.x = Math.PI / 2;
            [-0.5, -0.25, 0].forEach((angle) => add(disk, new THREE.SphereGeometry(0.06, 12, 12), glow, Math.sin(angle) * 1.26, 0.08, Math.cos(angle) * 1.26));
            return disk;
        });
        const bit = box(0.11, 0.11, 0.11, 0.02);
        const bits = Array.from({ length: 24 }, () => add(database, bit, glow));

        const models = [computer, phone, database];
        const shown = [0, 0, 0]; // 0 = hidden, 1 = fully visible
        models.forEach((model) => {
            model.visible = false;
            scene.add(model);
        });

        // ---------- floor rings and dust ----------
        [1.7, 2.2, 2.7].forEach((radius, i) => {
            const material = new THREE.MeshBasicMaterial({ color: SKY, transparent: true, opacity: 0.4 - i * 0.12 });
            add(scene, new THREE.TorusGeometry(radius, 0.01, 8, 160), material, 0, -2, 0).rotation.x = Math.PI / 2;
        });
        const points = new Float32Array(250 * 3).map(() => (Math.random() - 0.5) * 11);
        const dustGeometry = new THREE.BufferGeometry();
        dustGeometry.setAttribute("position", new THREE.BufferAttribute(points, 3));
        const dust = new THREE.Points(dustGeometry, new THREE.PointsMaterial({ color: SKY, size: 0.03, transparent: true, opacity: 0.6 }));
        dust.position.z = -4;
        scene.add(dust);

        const pointer = { x: 0, y: 0 };
        const onMove = (event) => {
            const rect = host.getBoundingClientRect();
            pointer.x = THREE.MathUtils.clamp((event.clientX - rect.left) / rect.width - 0.5, -0.8, 0.8);
            pointer.y = THREE.MathUtils.clamp((event.clientY - rect.top) / rect.height - 0.5, -0.8, 0.8);
        };
        window.addEventListener("pointermove", onMove);

        const timer = new THREE.Timer();
        let current = -1;
        let since = 0;

        const draw = () => {
            timer.update();
            const delta = Math.min(timer.getDelta(), 0.1);
            const time = reduced ? 0 : timer.getElapsed();
            if (current !== activeRef.current) {
                current = activeRef.current;
                since = 0;
            }
            since += delta;

            models.forEach((model, i) => {
                // the old model leaves before the new one arrives
                const others = shown.some((value, j) => j !== i && value > 0.05);
                const target = i === current && !others ? 1 : 0;
                shown[i] = reduced ? Number(i === current) : THREE.MathUtils.damp(shown[i], target, 9, delta);
                model.visible = shown[i] > 0.02;
                model.scale.setScalar(Math.max(shown[i], 0.001));
                model.rotation.y = (1 - shown[i]) * (i === current ? -2.5 : 2.5) + Math.sin(time * 0.7) * 0.22 + pointer.x * 0.6;
                model.rotation.x = 0.06 + pointer.y * 0.25;
                model.position.y = Math.sin(time * 1.5) * 0.07;
            });

            const screenTime = reduced ? 20 : since;
            if (current === 0) terminal.update(screenTime);
            if (current === 1) phoneScreen.update(screenTime);
            disks.forEach((disk, i) => (disk.position.y = (i - 1) * 0.95 + Math.sin(time * 2.4 - i) * 0.07));
            bits.forEach((cube, i) => {
                const rise = (time * 0.35 + i / bits.length) % 1;
                const angle = i * 2.4 + time * 0.6;
                cube.position.set(Math.cos(angle) * 1.75, -1.6 + rise * 3.2, Math.sin(angle) * 1.75);
                cube.rotation.set(time + i, time, 0);
                cube.scale.setScalar(Math.sin(rise * Math.PI));
            });
            dust.rotation.y = time * 0.03;
            renderer.render(scene, camera);
        };

        const resize = () => {
            const { clientWidth: width, clientHeight: height } = host;
            if (!width || !height) return;
            renderer.setSize(width, height);
            camera.aspect = width / height;
            camera.position.set(0, 0.5, Math.max(10, 9.4 / camera.aspect)); // fits narrow screens
            camera.lookAt(0, -0.15, 0);
            camera.updateProjectionMatrix();
            draw();
        };
        const resizer = new ResizeObserver(resize);
        resizer.observe(host);
        const visibility = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? draw : null));
        visibility.observe(host);

        return () => {
            renderer.setAnimationLoop(null);
            resizer.disconnect();
            visibility.disconnect();
            window.removeEventListener("pointermove", onMove);
            scene.traverse((object) => {
                object.geometry?.dispose();
                object.material?.dispose();
            });
            terminal.texture.dispose();
            phoneScreen.texture.dispose();
            environment.dispose();
            pmrem.dispose();
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, []);

    return <div ref={hostRef} aria-hidden="true" className="absolute inset-0" />;
}

export default function TechShowcase() {
    const [active, setActive] = useState(0);
    const reduced = useReducedMotion();

    // next model every few seconds; clicking a button restarts the timer
    useEffect(() => {
        if (reduced) return;
        const timer = setTimeout(() => setActive((active + 1) % slides.length), SECONDS * 1000);
        return () => clearTimeout(timer);
    }, [active, reduced]);

    const slide = slides[active];

    return (
        <section className="relative overflow-hidden bg-white px-4 py-14 text-[#0B1224] sm:px-8 sm:py-20">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#55B1FC]/15 blur-[130px]" />

            <div className="relative mx-auto max-w-5xl text-center">
                <div className="min-h-[150px] sm:min-h-[140px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                            exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
                            transition={{ duration: 0.35 }}
                        >
                            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#2B53B4]">{slide.label}</span>
                            <h2 className="mt-3 text-3xl font-bold sm:text-5xl">{slide.title}</h2>
                            <p className="mt-3 text-sm text-[#6B6B6B] sm:text-base">{slide.text}</p>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="relative h-[360px] sm:h-[500px] lg:h-[560px]">
                    <Showcase3D active={active} />
                </div>

                <div className="mx-auto mt-4 grid max-w-md grid-cols-3 gap-2 sm:gap-3">
                    {slides.map((item, i) => (
                        <button
                            key={item.label}
                            type="button"
                            onClick={() => setActive(i)}
                            aria-pressed={i === active}
                            className={`relative cursor-pointer overflow-hidden rounded-full border py-3 text-xs font-semibold transition-colors sm:text-sm ${i === active ? "border-[#2B53B4] text-[#2B53B4]" : "border-[#DCE6F7] text-[#6B6B6B] hover:text-[#2B53B4]"
                                }`}
                        >
                            {i === active && (
                                <motion.span
                                    key={active}
                                    initial={{ scaleX: reduced ? 1 : 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{ duration: SECONDS, ease: "linear" }}
                                    className="absolute inset-0 origin-left bg-[#55B1FC]/25"
                                />
                            )}
                            <span className="relative">{item.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}