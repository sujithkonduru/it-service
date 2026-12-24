import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const BLUE = "#2B53B4";
const SKY = "#55B1FC";

export default function LightBulb({ height = 250 }) {
    const mountRef = useRef(null);
    const haloRef = useRef(null);
    const onRef = useRef(true);
    const [on, setOn] = useState(true);

    const toggle = () => {
        onRef.current = !onRef.current;
        setOn(onRef.current);
    };

    useEffect(() => {
        const mount = mountRef.current;
        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        } catch {
            return;
        }
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        mount.appendChild(renderer.domElement);
        renderer.domElement.style.display = "block";

        const scene = new THREE.Scene();
        // view is 5 units tall: top edge y = 2.5, bottom edge y = -2.5
        const camera = new THREE.PerspectiveCamera(20, 1, 0.1, 100);
        camera.position.z = 2.5 / Math.tan(THREE.MathUtils.degToRad(10));
        const pmrem = new THREE.PMREMGenerator(renderer);
        const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
        scene.environment = env.texture;

        // everything hangs from the top, so it can swing
        const pendulum = new THREE.Group();
        pendulum.position.y = 2.55;
        scene.add(pendulum);
        const add = (geometry, material, y = 0, parent = pendulum) => {
            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.y = y;
            parent.add(mesh);
            return mesh;
        };
        const cylinder = (r, h) => new THREE.CylinderGeometry(r, r, h, 48);

        /* cord and socket */
        const black = new THREE.MeshStandardMaterial({ color: "#10182e", metalness: 0.7, roughness: 0.22 });
        add(cylinder(0.025, 1.2), black, -0.55);
        add(cylinder(0.3, 0.22), black, -1.22);
        add(cylinder(0.43, 0.8), black, -1.7);
        add(new THREE.TorusGeometry(0.43, 0.025, 12, 64), black, -1.34).rotation.x = Math.PI / 2;

        /* glow inside the glass */
        const glowTexture = (inner, outer) => {
            const canvas = document.createElement("canvas");
            canvas.width = canvas.height = 256;
            const c = canvas.getContext("2d");
            const g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
            g.addColorStop(0, inner);
            g.addColorStop(0.45, outer);
            g.addColorStop(1, "rgba(85,177,252,0)");
            c.fillStyle = g;
            c.fillRect(0, 0, 256, 256);
            const map = new THREE.CanvasTexture(canvas);
            map.colorSpace = THREE.SRGBColorSpace;
            return map;
        };
        const sprite = (map, w, h, y) => {
            const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false }));
            s.scale.set(w, h, 1);
            s.position.y = y;
            pendulum.add(s);
            return s;
        };
        const aura = sprite(glowTexture("rgba(85,177,252,1)", "rgba(85,177,252,.45)"), 3.3, 3.3, -3.5);
        aura.renderOrder = -1;
        const bulbGlow = sprite(glowTexture("rgba(85,177,252,.95)", "rgba(43,83,180,.75)"), 2.5, 2.3, -3.5);
        const hotLine = sprite(glowTexture("rgba(255,255,255,1)", "rgba(85,177,252,.9)"), 2.3, 0.75, -3.5);

        /* stem, support wires and filament */
        const wire = new THREE.MeshStandardMaterial({ color: "#8a97b5", metalness: 0.8, roughness: 0.3 });
        const tube = (points, radius, material) => {
            const curve = new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "catmullrom", 0.1);
            return add(new THREE.TubeGeometry(curve, 120, radius, 8), material);
        };
        tube([[0, -2.1], [0, -2.9]], 0.06, wire);
        add(new THREE.TorusGeometry(0.1, 0.035, 12, 32), wire, -2.62);
        [-1, 1].forEach((s) => tube([[s * 0.1, -2.1], [s * 0.16, -2.75], [s * 0.46, -3.5]], 0.018, wire));
        const filament = new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false });
        const zigzag = Array.from({ length: 19 }, (_, i) => [-0.55 + (i * 1.1) / 18, -3.5 + (i % 2 ? 0.035 : -0.035)]);
        tube(zigzag, 0.028, filament);

        /* glass: clear in the middle, blue at the edges */
        const profile = [
            [0.4, -2.1], [0.43, -2.35], [0.55, -2.65], [0.8, -3.05], [0.98, -3.45],
            [0.98, -3.85], [0.82, -4.22], [0.52, -4.47], [0.22, -4.58], [0.001, -4.6],
        ].map(([x, y]) => new THREE.Vector2(x, y));
        const shape = new THREE.LatheGeometry(new THREE.SplineCurve(profile).getPoints(60), 72);
        shape.computeVertexNormals();
        const glass = new THREE.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            side: THREE.DoubleSide,
            uniforms: { uOn: { value: 1 } },
            vertexShader: `
                varying vec3 vNormal; varying vec3 vView;
                void main() {
                    vec4 view = modelViewMatrix * vec4(position, 1.0);
                    vNormal = normalize(normalMatrix * normal);
                    vView = -view.xyz;
                    gl_Position = projectionMatrix * view;
                }`,
            fragmentShader: `
                uniform float uOn;
                varying vec3 vNormal; varying vec3 vView;
                void main() {
                    vec3 n = normalize(vNormal);
                    vec3 v = normalize(vView);
                    if (!gl_FrontFacing) n = -n;
                    float edge = pow(1.0 - abs(dot(n, v)), 2.0);
                    float shine = pow(max(dot(n, normalize(vec3(-0.6, 0.35, 0.7))), 0.0), 60.0);
                    vec3 off = vec3(0.45, 0.52, 0.66);
                    vec3 lit = mix(vec3(0.333, 0.694, 0.988), vec3(0.169, 0.325, 0.706), edge);
                    vec3 color = mix(mix(off, lit, uOn), vec3(1.0), shine);
                    gl_FragColor = vec4(color, clamp(0.04 + edge * 0.85 + shine, 0.0, 1.0));
                }`,
        });
        add(shape, glass);

        const resize = () => {
            const { clientWidth: w, clientHeight: h } = mount;
            if (!w || !h) return;
            renderer.setSize(w, h);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
        };
        const observer = new ResizeObserver(resize);
        observer.observe(mount);
        resize();

        const off = new THREE.Color("#8a97b5");
        const hot = new THREE.Color("#e8f6ff");
        let power = 0;
        let since = 0;
        let was = false;
        let last = performance.now();
        renderer.setAnimationLoop((now) => {
            const dt = Math.min(Math.max(now - last, 0) / 1000, 0.05);
            last = now;
            const t = now / 1000;

            if (onRef.current && !was) since = 0;
            was = onRef.current;
            since += dt;

            let target = onRef.current ? 1 : 0;
            if (!reduce && onRef.current) {
                if (since < 1 && Math.sin(since * 34) < -0.2) target = 0.15; // flickers while starting
                else target = 0.92 + Math.sin(t * 2.2) * 0.08;               // then breathes
            }
            power = reduce ? target : THREE.MathUtils.damp(power, target, 25, dt);

            glass.uniforms.uOn.value = power;
            filament.color.copy(off).lerp(hot, power);
            aura.material.opacity = power;
            bulbGlow.material.opacity = power;
            hotLine.material.opacity = power;
            if (haloRef.current) {
                haloRef.current.style.opacity = power;
                haloRef.current.style.transform = `translate(-50%, -50%) scale(${0.85 + power * 0.15})`;
            }
            pendulum.rotation.z = reduce ? 0 : Math.sin(t * 1.3) * 0.045;
            renderer.render(scene, camera);
        });

        return () => {
            renderer.setAnimationLoop(null);
            observer.disconnect();
            scene.traverse((o) => {
                o.geometry?.dispose();
                o.material?.map?.dispose();
                o.material?.dispose();
            });
            env.dispose();
            pmrem.dispose();
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, []);

    return (
        <section className="relative w-full overflow-hidden bg-white" style={{ height }}>
            {/* soft light around the bulb */}
            <div
                ref={haloRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[65%] rounded-full"
                style={{
                    width: height * 2.4,
                    height: height * 0.7,
                    transform: "translate(-50%, -50%)",
                    background: `radial-gradient(circle ${height * 0.35}px, ${SKY} 0%, ${SKY}cc 40%, ${BLUE}59 70%, transparent 100%), radial-gradient(ellipse closest-side, ${SKY}99 0%, ${BLUE}33 55%, transparent 100%)`,
                }}
            />
            <div ref={mountRef} className="absolute inset-0" />
            <button
                type="button"
                onClick={toggle}
                aria-pressed={on}
                aria-label={on ? "Switch the light off" : "Switch the light on"}
                className="absolute bottom-0 left-1/2 h-1/2 w-28 -translate-x-1/2 cursor-pointer rounded-full"
            />
        </section>
    );
}