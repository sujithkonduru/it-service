import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const BLUE = "#2B53B4";
const SKY = "#55B1FC";

export default function ContactRobo() {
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
        renderer.toneMapping = THREE.NeutralToneMapping;
        host.appendChild(renderer.domElement);
        renderer.domElement.style.display = "block";

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
        const pmrem = new THREE.PMREMGenerator(renderer);
        const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
        scene.environment = environment.texture;
        scene.environmentIntensity = 0.65;
        const key = new THREE.DirectionalLight("#ffffff", 1.4);
        key.position.set(3, 5, 6);
        const rim = new THREE.PointLight(SKY, 30);
        rim.position.set(-3.5, 1.5, 1);
        scene.add(key, rim);

        const shell = new THREE.MeshPhysicalMaterial({ color: "#f4f6fa", roughness: 0.25, clearcoat: 1 });
        const blue = new THREE.MeshPhysicalMaterial({ color: BLUE, roughness: 0.3, clearcoat: 1 });
        const dark = new THREE.MeshStandardMaterial({ color: "#131a2b", metalness: 0.6, roughness: 0.25 });
        const glow = new THREE.MeshBasicMaterial({ color: "#7fd0ff", toneMapped: false });

        const add = (geometry, material, parent, x = 0, y = 0, z = 0) => {
            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(x, y, z);
            parent.add(mesh);
            return mesh;
        };
        const box = (w, h, d, r) => new RoundedBoxGeometry(w, h, d, 6, r);
        const ball = (r) => new THREE.SphereGeometry(r, 32, 32);
        const torus = (r, t, arc) => new THREE.TorusGeometry(r, t, 16, 80, arc);
        const capsule = (r, h) => new THREE.CapsuleGeometry(r, h, 8, 32);

        const robot = new THREE.Group();
        scene.add(robot);

        /* head with visor, eyes and smile */
        const head = new THREE.Group();
        head.position.y = 0.95;
        robot.add(head);
        add(box(1.85, 1.45, 1.35, 0.62), shell, head);
        add(box(1.45, 0.92, 0.3, 0.15), dark, head, 0, -0.02, 0.57);
        const eyes = [-0.3, 0.3].map((x) => {
            const eye = add(capsule(0.1, 0.1), glow, head, x, 0.08, 0.72);
            eye.scale.z = 0.3;
            return eye;
        });
        add(torus(0.15, 0.025, Math.PI), glow, head, 0, -0.17, 0.73).rotation.z = Math.PI;

        /* headset with microphone: ready to talk */
        add(torus(1.02, 0.07, Math.PI), blue, head, 0, 0.02, 0);
        [-1, 1].forEach((side) => {
            add(new THREE.CylinderGeometry(0.34, 0.34, 0.24, 40), blue, head, side * 1.0, 0, 0).rotation.z = Math.PI / 2;
            add(torus(0.2, 0.035), glow, head, side * 1.14, 0, 0).rotation.y = Math.PI / 2;
        });
        const mic = new THREE.CatmullRomCurve3([
            new THREE.Vector3(-1.08, -0.2, 0.1),
            new THREE.Vector3(-1.0, -0.6, 0.65),
            new THREE.Vector3(-0.42, -0.57, 0.86),
        ]);
        add(new THREE.TubeGeometry(mic, 40, 0.035, 10), dark, head);
        add(ball(0.1), blue, head, -0.42, -0.57, 0.86);

        /* neck and body */
        add(new THREE.CylinderGeometry(0.24, 0.3, 0.3, 32), dark, robot, 0, 0.12, 0);
        add(box(1.6, 1.55, 0.95, 0.45), shell, robot, 0, -0.72, 0);
        add(box(0.95, 0.75, 0.15, 0.07), blue, robot, 0, -0.66, 0.46);
        const bars = [-0.24, -0.08, 0.08, 0.24].map((x) => add(box(0.08, 0.3, 0.04, 0.02), glow, robot, x, -0.66, 0.55));

        /* arms, pivot at the shoulder */
        const arms = [-1, 1].map((side) => {
            const arm = new THREE.Group();
            arm.position.set(side * 0.96, -0.3, 0);
            robot.add(arm);
            add(ball(0.23), blue, arm);
            add(capsule(0.15, 0.4), shell, arm, side * 0.05, -0.42, 0);
            add(ball(0.15), dark, arm, side * 0.07, -0.76, 0);
            add(capsule(0.14, 0.3), shell, arm, side * 0.08, -1.04, 0);
            add(ball(0.18), blue, arm, side * 0.09, -1.38, 0);
            return arm;
        });

        /* hover base and rings */
        add(new THREE.CylinderGeometry(0.5, 0.24, 0.35, 48), dark, robot, 0, -1.68, 0);
        const jet = add(torus(0.32, 0.045), glow, robot, 0, -1.92, 0);
        jet.rotation.x = Math.PI / 2;
        const rings = [0.85, 1.3, 1.75].map((radius, i) => {
            const material = new THREE.MeshBasicMaterial({ color: BLUE, transparent: true, opacity: 0.4 - i * 0.11 });
            const ring = add(torus(radius, 0.014), material, scene, 0, -2.3, 0);
            ring.rotation.x = Math.PI / 2;
            return ring;
        });

        /* floating message bubbles */
        const bubble = (x, y, draw) => {
            const canvas = document.createElement("canvas");
            canvas.width = canvas.height = 128;
            const c = canvas.getContext("2d");
            c.fillStyle = BLUE;
            c.beginPath();
            c.arc(64, 64, 62, 0, Math.PI * 2);
            c.fill();
            c.strokeStyle = c.fillStyle = "#fff";
            c.lineWidth = 8;
            c.lineJoin = c.lineCap = "round";
            draw(c);
            const map = new THREE.CanvasTexture(canvas);
            map.colorSpace = THREE.SRGBColorSpace;
            const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map, toneMapped: false }));
            sprite.position.set(x, y, 0.3);
            sprite.userData.y = y;
            scene.add(sprite);
            return sprite;
        };
        const bubbles = [
            // mail
            bubble(-1.95, 1.35, (c) => { c.strokeRect(32, 42, 64, 44); c.beginPath(); c.moveTo(32, 44); c.lineTo(64, 68); c.lineTo(96, 44); c.stroke(); }),
            // chat
            bubble(1.95, 0.5, (c) => [42, 64, 86].forEach((x) => { c.beginPath(); c.arc(x, 64, 7, 0, Math.PI * 2); c.fill(); })),
            // idea
            bubble(-1.85, -0.9, (c) => { c.beginPath(); c.arc(64, 54, 22, 0, Math.PI * 2); c.stroke(); c.beginPath(); c.moveTo(54, 88); c.lineTo(74, 88); c.moveTo(58, 101); c.lineTo(70, 101); c.stroke(); }),
        ];

        const pointer = new THREE.Vector2();
        const onMove = (event) => {
            const rect = host.getBoundingClientRect();
            pointer.x = THREE.MathUtils.clamp((event.clientX - rect.left - rect.width / 2) / rect.width, -1, 1);
            pointer.y = THREE.MathUtils.clamp((event.clientY - rect.top - rect.height / 2) / rect.height, -1, 1);
        };
        window.addEventListener("pointermove", onMove);

        const draw = () => {
            const t = reduced ? 0 : performance.now() / 1000;
            robot.position.y = Math.sin(t * 1.6) * 0.08;
            robot.rotation.y += (pointer.x * 0.35 - robot.rotation.y) * 0.05;
            head.rotation.y += (pointer.x * 0.4 - head.rotation.y) * 0.08;
            head.rotation.x += (pointer.y * 0.2 - head.rotation.x) * 0.08;
            eyes.forEach((eye) => (eye.scale.y = t % 3.6 > 3.45 ? 0.1 : 1)); // blink

            // waves for a moment every few seconds
            const wave = reduced || t % 6 < 2.5 ? 2.4 + Math.sin(t * 8) * 0.25 : 0.2;
            arms[1].rotation.z += (wave - arms[1].rotation.z) * (reduced ? 1 : 0.1);
            arms[0].rotation.z = -0.16 - Math.sin(t * 1.6) * 0.05;

            bars.forEach((bar, i) => (bar.scale.y = 0.4 + Math.abs(Math.sin(t * 3 + i)) * 0.9));
            bubbles.forEach((b, i) => (b.position.y = b.userData.y + Math.sin(t * 1.4 + i * 2) * 0.12));
            bubbles.forEach((b) => b.scale.setScalar(0.55));
            rings.forEach((ring, i) => ring.scale.setScalar(1 + Math.sin(t * 2 - i) * 0.05));
            jet.scale.setScalar(1 + Math.sin(t * 10) * 0.07);
            renderer.render(scene, camera);
        };

        const resize = () => {
            const { clientWidth: w, clientHeight: h } = host;
            if (!w || !h) return;
            renderer.setSize(w, h);
            camera.aspect = w / h;
            const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
            // fit the robot and bubbles on any screen
            camera.position.set(0, -0.25, Math.max(2.6 / tan, 2.45 / (tan * camera.aspect)));
            camera.updateProjectionMatrix();
            draw();
        };
        const resizer = new ResizeObserver(resize);
        resizer.observe(host);
        const visibility = new IntersectionObserver(([entry]) =>
            renderer.setAnimationLoop(entry.isIntersecting && !reduced ? draw : null)
        );
        visibility.observe(host);

        return () => {
            renderer.setAnimationLoop(null);
            resizer.disconnect();
            visibility.disconnect();
            window.removeEventListener("pointermove", onMove);
            scene.traverse((o) => {
                o.geometry?.dispose();
                o.material?.map?.dispose();
                o.material?.dispose();
            });
            environment.dispose();
            pmrem.dispose();
            renderer.dispose();
            renderer.domElement.remove();
        };
    }, []);

    return (
        <div ref={hostRef} aria-hidden="true" className="absolute inset-0">
            {failed && <p className="flex h-full items-center justify-center text-sm text-[#6B6B6B]">3D preview is not available on this device.</p>}
        </div>
    );
}