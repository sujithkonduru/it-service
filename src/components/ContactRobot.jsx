import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const ORANGE = 0xeb5c29;

export default function ContactRobot() {
    const hostRef = useRef(null);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        const host = hostRef.current;
        let renderer;
        try {
            renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        } catch {
            setFailed(true);
            return;
        }
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        host.appendChild(renderer.domElement);
        renderer.domElement.style.display = "block";

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);

        // studio reflections
        const pmrem = new THREE.PMREMGenerator(renderer);
        const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
        scene.environment = environment.texture;
        scene.environmentIntensity = 0.55;

        const key = new THREE.DirectionalLight(0xffffff, 1.6);
        key.position.set(3, 5, 6);
        const rim = new THREE.PointLight(ORANGE, 40);
        rim.position.set(-3, 2, -2);
        const fill = new THREE.PointLight(ORANGE, 12);
        fill.position.set(3, -2, 2);
        scene.add(key, rim, fill);

        // ---------- materials ----------
        const shell = new THREE.MeshPhysicalMaterial({ color: 0xe9ebef, metalness: 0.25, roughness: 0.28, clearcoat: 1 });
        const dark = new THREE.MeshStandardMaterial({ color: 0x1b1d22, metalness: 0.8, roughness: 0.35 });
        const glass = new THREE.MeshBasicMaterial({ color: 0x0b0d12 });
        const accent = new THREE.MeshStandardMaterial({ color: ORANGE, metalness: 0.5, roughness: 0.3 });
        const glow = new THREE.MeshBasicMaterial({ color: 0xff7a3d, toneMapped: false });

        const mesh = (geometry, material, parent, x = 0, y = 0, z = 0) => {
            const m = new THREE.Mesh(geometry, material);
            m.position.set(x, y, z);
            parent.add(m);
            return m;
        };
        const box = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 6, r);
        const ball = (r) => new THREE.SphereGeometry(r, 32, 32);
        const torus = (r, t) => new THREE.TorusGeometry(r, t, 16, 100);

        const robot = new THREE.Group();
        scene.add(robot);

        // ---------- head ----------
        const head = new THREE.Group();
        head.position.y = 0.85;
        robot.add(head);

        mesh(box(1.9, 1.35, 1.3, 0.48), shell, head);
        mesh(box(1.55, 0.95, 0.2, 0.09), glass, head, 0, -0.02, 0.6);

        const eyes = [-0.34, 0.34].map((x) => {
            const eye = mesh(new THREE.CapsuleGeometry(0.12, 0.1, 8, 24), glow, head, x, 0.07, 0.72);
            eye.scale.z = 0.3;
            return eye;
        });
        const smile = mesh(new THREE.TorusGeometry(0.16, 0.025, 12, 40, Math.PI), glow, head, 0, -0.18, 0.72);
        smile.rotation.z = Math.PI;

        [-1, 1].forEach((side) => {
            const ear = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.2, 40), dark, head, side * 0.99, 0, 0);
            ear.rotation.z = Math.PI / 2;
            mesh(torus(0.18, 0.035), glow, head, side * 1.1, 0, 0).rotation.y = Math.PI / 2;
        });

        mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.32, 16), dark, head, 0, 0.83, 0);
        const beacon = mesh(ball(0.09), glow, head, 0, 1.02, 0);

        // ---------- neck and body ----------
        mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.22, 32), dark, robot, 0, 0.07, 0);

        const torso = mesh(new THREE.CapsuleGeometry(0.62, 0.36, 12, 48), shell, robot, 0, -0.7, 0);
        torso.scale.z = 0.82;

        mesh(torus(0.29, 0.06), dark, robot, 0, -0.58, 0.5);
        const core = mesh(ball(0.17), glow, robot, 0, -0.58, 0.46);
        core.scale.z = 0.5;
        mesh(torus(0.57, 0.035), accent, robot, 0, -1.08, 0).rotation.x = Math.PI / 2;

        // ---------- arms (pivot at the shoulder) ----------
        const arms = [-1, 1].map((side) => {
            const arm = new THREE.Group();
            arm.position.set(side * 0.78, -0.35, 0);
            robot.add(arm);
            mesh(ball(0.18), accent, arm);
            mesh(new THREE.CapsuleGeometry(0.13, 0.48, 8, 24), shell, arm, side * 0.06, -0.44, 0);
            mesh(ball(0.17), dark, arm, side * 0.09, -0.88, 0);
            arm.rotation.z = side * 0.22;
            return arm;
        });

        // ---------- hover thruster and platform ----------
        mesh(new THREE.CylinderGeometry(0.34, 0.16, 0.26, 40), dark, robot, 0, -1.6, 0);
        const jet = mesh(torus(0.24, 0.035), glow, robot, 0, -1.78, 0);
        jet.rotation.x = Math.PI / 2;

        const platform = new THREE.Group();
        platform.position.y = -2.25;
        scene.add(platform);
        const rings = [0.75, 1.15, 1.55].map((radius, i) => {
            const material = new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0.55 - i * 0.16 });
            const ring = mesh(torus(radius, 0.012), material, platform);
            ring.rotation.x = Math.PI / 2;
            return ring;
        });

        // ---------- orbit ring with satellites ----------
        const orbit = new THREE.Group();
        orbit.rotation.set(1.25, 0.25, 0);
        orbit.position.y = -0.3;
        scene.add(orbit);
        mesh(torus(1.75, 0.006), new THREE.MeshBasicMaterial({ color: ORANGE, transparent: true, opacity: 0.35 }), orbit);
        const satellites = [0, 1, 2].map(() => mesh(ball(0.055), glow, orbit));

        // ---------- particles ----------
        const points = new Float32Array(180 * 3);
        for (let i = 0; i < points.length; i += 3) {
            points[i] = (Math.random() - 0.5) * 9;
            points[i + 1] = (Math.random() - 0.5) * 7;
            points[i + 2] = -Math.random() * 4;
        }
        const dustGeometry = new THREE.BufferGeometry();
        dustGeometry.setAttribute("position", new THREE.BufferAttribute(points, 3));
        const dust = new THREE.Points(
            dustGeometry,
            new THREE.PointsMaterial({ color: ORANGE, size: 0.035, transparent: true, opacity: 0.7 })
        );
        scene.add(dust);

        // ---------- pointer tracking ----------
        const pointer = new THREE.Vector2();
        const onPointerMove = (event) => {
            const rect = host.getBoundingClientRect();
            pointer.x = THREE.MathUtils.clamp((event.clientX - rect.left - rect.width / 2) / rect.width, -1, 1);
            pointer.y = THREE.MathUtils.clamp((event.clientY - rect.top - rect.height / 2) / rect.height, -1, 1);
        };
        window.addEventListener("pointermove", onPointerMove);

        // ---------- animation ----------
        const startedAt = performance.now();
        const draw = () => {
            const t = reduced ? 0 : (performance.now() - startedAt) / 1000;

            robot.position.y = Math.sin(t * 1.6) * 0.09;
            robot.rotation.y += (pointer.x * 0.35 - robot.rotation.y) * 0.05;
            head.rotation.y += (pointer.x * 0.45 - head.rotation.y) * 0.08;
            head.rotation.x += (pointer.y * 0.25 - head.rotation.x) * 0.08;

            const blink = t % 3.6 > 3.45 ? 0.1 : 1;
            eyes.forEach((eye) => (eye.scale.y = blink));
            beacon.scale.setScalar(1 + Math.sin(t * 4) * 0.18);
            core.scale.set(1 + Math.sin(t * 3) * 0.08, 1 + Math.sin(t * 3) * 0.08, 0.5);

            // the robot waves every few seconds
            const waving = t % 7 < 2.4;
            const wave = waving ? 2.45 + Math.sin(t * 9) * 0.28 : 0.22 + Math.sin(t * 1.6) * 0.06;
            arms[1].rotation.z += (wave - arms[1].rotation.z) * 0.1;
            arms[0].rotation.z = -0.22 - Math.sin(t * 1.6) * 0.06;

            jet.scale.setScalar(1 + Math.sin(t * 12) * 0.07);
            rings.forEach((ring, i) => ring.scale.setScalar(1 + Math.sin(t * 2 - i) * 0.05));
            satellites.forEach((satellite, i) => {
                const angle = t * 0.6 + (i * Math.PI * 2) / 3;
                satellite.position.set(Math.cos(angle) * 1.75, Math.sin(angle) * 1.75, 0);
            });
            dust.rotation.y = Math.sin(t * 0.15) * 0.2;

            renderer.render(scene, camera);
        };

        // ---------- responsive sizing ----------
        const resize = () => {
            const { clientWidth: width, clientHeight: height } = host;
            if (!width || !height) return;
            renderer.setSize(width, height);
            camera.aspect = width / height;
            // keep the whole robot in view on narrow screens
            const distance = Math.max(8.4, 6.6 / camera.aspect);
            camera.position.set(0, -0.2, distance);
            camera.updateProjectionMatrix();
            draw();
        };
        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(host);
        resize();

        // only animate while on screen
        const visibility = new IntersectionObserver(([entry]) => {
            renderer.setAnimationLoop(entry.isIntersecting && !reduced ? draw : null);
        });
        visibility.observe(host);

        return () => {
            renderer.setAnimationLoop(null);
            resizeObserver.disconnect();
            visibility.disconnect();
            window.removeEventListener("pointermove", onPointerMove);
            scene.traverse((object) => {
                object.geometry?.dispose();
                object.material?.dispose();
            });
            environment.dispose();
            pmrem.dispose();
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, []);

    return (
        <div ref={hostRef} className="pointer-events-none absolute inset-x-0 bottom-24 top-20" aria-hidden="true">
            {failed && (
                <p className="flex h-full items-center justify-center text-sm text-white/40">
                    3D preview is not available on this device.
                </p>
            )}
        </div>
    );
}