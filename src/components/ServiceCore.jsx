// import { useEffect, useRef } from "react";
// import * as THREE from "three";

// const COUNT = 1400;
// const TAU = Math.PI * 2;
// const rand = (n = 1) => (Math.random() - 0.5) * n;

// // One 3D shape per service, in the same order as SERVICES in HeroBoard.jsx
// const SHAPES = [
//     // Cloud: overlapping puffs
//     (i) => {
//         const puffs = [[-0.85, -0.15, 0.6], [0, 0.2, 0.9], [0.9, -0.1, 0.65], [0.1, -0.3, 0.7]];
//         const [cx, cy, r] = puffs[i % puffs.length];
//         const v = new THREE.Vector3().randomDirection().multiplyScalar(r);
//         return [cx + v.x, cy + v.y, v.z];
//     },
//     // AI: neural sphere
//     (i) => {
//         const y = 1 - (i / (COUNT - 1)) * 2;
//         const r = Math.sqrt(1 - y * y);
//         const a = i * 2.39996;
//         return [Math.cos(a) * r * 1.25, y * 1.25, Math.sin(a) * r * 1.25];
//     },
//     // Cyber security: shield
//     (i) => {
//         const t = Math.random();
//         const half = t < 0.45 ? 1.05 : 1.05 * Math.sqrt(1 - ((t - 0.45) / 0.55) ** 2);
//         const edge = i % 3 === 0;
//         const x = edge ? half * (Math.random() < 0.5 ? -1 : 1) : rand(2) * half;
//         return [x, 1.2 - t * 2.5, rand(0.25)];
//     },
//     // Web development: cube frame
//     (i) => {
//         const p = [rand(1.9), rand(1.9), rand(1.9)];
//         p[i % 3] = Math.random() < 0.5 ? -0.95 : 0.95;
//         p[(i + 1) % 3] = Math.random() < 0.5 ? -0.95 : 0.95;
//         return p;
//     },
//     // Mobile apps: phone outline and screen
//     (i) => {
//         if (i % 4 === 0) return [rand(1.1), rand(2.1), 0];
//         const side = Math.random() < 0.3;
//         const x = side ? rand(1.35) : Math.random() < 0.5 ? -0.68 : 0.68;
//         const y = side ? (Math.random() < 0.5 ? -1.25 : 1.25) : rand(2.5);
//         return [x, y, rand(0.15)];
//     },
//     // DevOps: infinity loop
//     () => {
//         const a = Math.random() * TAU;
//         const d = 1 + Math.sin(a) ** 2;
//         return [(1.6 * Math.cos(a)) / d + rand(0.2), (1.6 * Math.sin(a) * Math.cos(a)) / d + rand(0.2), rand(0.3)];
//     },
// ];

// export default function ServiceCore({ active }) {
//     const mountRef = useRef(null);
//     const activeRef = useRef(active);
//     activeRef.current = active;

//     useEffect(() => {
//         const mount = mountRef.current;
//         const scene = new THREE.Scene();
//         const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
//         camera.position.z = 4.2;

//         const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
//         renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
//         mount.appendChild(renderer.domElement);
//         Object.assign(renderer.domElement.style, { width: "100%", height: "100%", display: "block" });

//         const targets = SHAPES.map((shape) => {
//             const data = new Float32Array(COUNT * 3);
//             for (let i = 0; i < COUNT; i++) data.set(shape(i), i * 3);
//             return data;
//         });

//         const colors = new Float32Array(COUNT * 3);
//         const palette = ["#EB5C29", "#FFB17C", "#EB5C29", "#fed7aa"].map((c) => new THREE.Color(c));
//         for (let i = 0; i < COUNT; i++) palette[i % palette.length].toArray(colors, i * 3);

//         const geometry = new THREE.BufferGeometry();
//         geometry.setAttribute("position", new THREE.BufferAttribute(targets[0].slice(), 3));
//         geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
//         const material = new THREE.PointsMaterial({
//             size: 0.035,
//             vertexColors: true,
//             transparent: true,
//             blending: THREE.AdditiveBlending,
//             depthWrite: false,
//         });
//         const points = new THREE.Points(geometry, material);
//         scene.add(points);

//         const ring = new THREE.Mesh(
//             new THREE.TorusGeometry(1.65, 0.006, 8, 120),
//             new THREE.MeshBasicMaterial({ color: "#EB5C29", transparent: true, opacity: 0.45 })
//         );
//         ring.rotation.x = 1.25;
//         scene.add(ring);

//         const resize = () => {
//             const { clientWidth: w, clientHeight: h } = mount;
//             if (!w || !h) return;
//             renderer.setSize(w, h, false);
//             camera.aspect = w / h;
//             camera.updateProjectionMatrix();
//         };
//         const observer = new ResizeObserver(resize);
//         observer.observe(mount);
//         resize();

//         let frame;
//         const animate = (time) => {
//             const position = geometry.attributes.position.array;
//             const target = targets[activeRef.current];
//             for (let i = 0; i < position.length; i++) position[i] += (target[i] - position[i]) * 0.06;
//             geometry.attributes.position.needsUpdate = true;
//             points.rotation.y = Math.sin(time * 0.0006) * 0.6;
//             ring.rotation.z = time * 0.0004;
//             renderer.render(scene, camera);
//             frame = requestAnimationFrame(animate);
//         };
//         frame = requestAnimationFrame(animate);

//         return () => {
//             cancelAnimationFrame(frame);
//             observer.disconnect();
//             geometry.dispose();
//             material.dispose();
//             ring.geometry.dispose();
//             ring.material.dispose();
//             renderer.dispose();
//             renderer.domElement.remove();
//         };
//     }, []);

//     return <div ref={mountRef} className="h-full w-full" />;
// }


// import { useEffect, useRef } from "react";
// import * as THREE from "three";

// const COUNT = 1400;
// const TAU = Math.PI * 2;
// const rand = (n = 1) => (Math.random() - 0.5) * n;

// // One 3D shape per service, in the same order as SERVICES in HeroBoard.jsx
// const SHAPES = [
//     // Cloud: overlapping puffs
//     (i) => {
//         const puffs = [[-0.85, -0.15, 0.6], [0, 0.2, 0.9], [0.9, -0.1, 0.65], [0.1, -0.3, 0.7]];
//         const [cx, cy, r] = puffs[i % puffs.length];
//         const v = new THREE.Vector3().randomDirection().multiplyScalar(r);
//         return [cx + v.x, cy + v.y, v.z];
//     },
//     // AI: neural sphere
//     (i) => {
//         const y = 1 - (i / (COUNT - 1)) * 2;
//         const r = Math.sqrt(1 - y * y);
//         const a = i * 2.39996;
//         return [Math.cos(a) * r * 1.25, y * 1.25, Math.sin(a) * r * 1.25];
//     },
//     // Cyber security: shield
//     (i) => {
//         const t = Math.random();
//         const half = t < 0.45 ? 1.05 : 1.05 * Math.sqrt(1 - ((t - 0.45) / 0.55) ** 2);
//         const edge = i % 3 === 0;
//         const x = edge ? half * (Math.random() < 0.5 ? -1 : 1) : rand(2) * half;
//         return [x, 1.2 - t * 2.5, rand(0.25)];
//     },
//     // Web development: cube frame
//     (i) => {
//         const p = [rand(1.9), rand(1.9), rand(1.9)];
//         p[i % 3] = Math.random() < 0.5 ? -0.95 : 0.95;
//         p[(i + 1) % 3] = Math.random() < 0.5 ? -0.95 : 0.95;
//         return p;
//     },
//     // Mobile apps: phone outline and screen
//     (i) => {
//         if (i % 4 === 0) return [rand(1.1), rand(2.1), 0];
//         const side = Math.random() < 0.3;
//         const x = side ? rand(1.35) : Math.random() < 0.5 ? -0.68 : 0.68;
//         const y = side ? (Math.random() < 0.5 ? -1.25 : 1.25) : rand(2.5);
//         return [x, y, rand(0.15)];
//     },
//     // DevOps: infinity loop
//     () => {
//         const a = Math.random() * TAU;
//         const d = 1 + Math.sin(a) ** 2;
//         return [(1.6 * Math.cos(a)) / d + rand(0.2), (1.6 * Math.sin(a) * Math.cos(a)) / d + rand(0.2), rand(0.3)];
//     },
// ];

// export default function ServiceCore({ active }) {
//     const mountRef = useRef(null);
//     const activeRef = useRef(active);
//     activeRef.current = active;

//     useEffect(() => {
//         const mount = mountRef.current;
//         const scene = new THREE.Scene();
//         const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
//         camera.position.z = 4.2;

//         const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
//         renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
//         mount.appendChild(renderer.domElement);
//         Object.assign(renderer.domElement.style, { width: "100%", height: "100%", display: "block" });

//         const targets = SHAPES.map((shape) => {
//             const data = new Float32Array(COUNT * 3);
//             for (let i = 0; i < COUNT; i++) data.set(shape(i), i * 3);
//             return data;
//         });

//         const colors = new Float32Array(COUNT * 3);
//         const palette = ["#2B53B4", "#55B1FC"].map((c) => new THREE.Color(c));
//         for (let i = 0; i < COUNT; i++) palette[i % palette.length].toArray(colors, i * 3);

//         const geometry = new THREE.BufferGeometry();
//         geometry.setAttribute("position", new THREE.BufferAttribute(targets[0].slice(), 3));
//         geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
//         const material = new THREE.PointsMaterial({
//             size: 0.035,
//             vertexColors: true,
//             transparent: true,
//             blending: THREE.NormalBlending, // additive blending disappears on white
//             depthWrite: false,
//         });
//         const points = new THREE.Points(geometry, material);
//         scene.add(points);

//         const ring = new THREE.Mesh(
//             new THREE.TorusGeometry(1.65, 0.006, 8, 120),
//             new THREE.MeshBasicMaterial({ color: "#2B53B4", transparent: true, opacity: 0.45 })
//         );
//         ring.rotation.x = 1.25;
//         scene.add(ring);

//         const resize = () => {
//             const { clientWidth: w, clientHeight: h } = mount;
//             if (!w || !h) return;
//             renderer.setSize(w, h, false);
//             camera.aspect = w / h;
//             camera.updateProjectionMatrix();
//         };
//         const observer = new ResizeObserver(resize);
//         observer.observe(mount);
//         resize();

//         let frame;
//         const animate = (time) => {
//             const position = geometry.attributes.position.array;
//             const target = targets[activeRef.current];
//             for (let i = 0; i < position.length; i++) position[i] += (target[i] - position[i]) * 0.06;
//             geometry.attributes.position.needsUpdate = true;
//             points.rotation.y = Math.sin(time * 0.0006) * 0.6;
//             ring.rotation.z = time * 0.0004;
//             renderer.render(scene, camera);
//             frame = requestAnimationFrame(animate);
//         };
//         frame = requestAnimationFrame(animate);

//         return () => {
//             cancelAnimationFrame(frame);
//             observer.disconnect();
//             geometry.dispose();
//             material.dispose();
//             ring.geometry.dispose();
//             ring.material.dispose();
//             renderer.dispose();
//             renderer.domElement.remove();
//         };
//     }, []);

//     return <div ref={mountRef} className="h-full w-full" />;
// }