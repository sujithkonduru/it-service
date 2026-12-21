
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

import {
  createWebsiteTexture,
  createMobileAppTexture,
} from "./ScreenTextures";

const ORANGE = "#EB5C29";
const CYCLE_SECONDS = 30;

const SERVICES = [
  {
    title: "Website Development",
    eyebrow: "01 / DIGITAL EXPERIENCES",
    description:
      "High-performance websites engineered to look beautiful and work seamlessly across desktop, tablet, and mobile.",
    features: [
      "Responsive design",
      "Modern React applications",
      "Hybrid web solutions",
      "Performance and accessibility",
    ],
  },
  {
    title: "Mobile Applications",
    eyebrow: "02 / MOBILE ENGINEERING",
    description:
      "Powerful mobile experiences that bring your products and services directly into your customers' hands.",
    features: [
      "Android and iOS applications",
      "Cross-platform development",
      "API and backend integration",
      "App deployment and maintenance",
    ],
  },
  {
    title: "Embedded Systems & IoT",
    eyebrow: "03 / CONNECTED TECHNOLOGY",
    description:
      "Connect software to the physical world through intelligent devices, real-time data, and hardware automation.",
    features: [
      "ESP32 and Raspberry Pi solutions",
      "Sensor and device integration",
      "IoT dashboards and automation",
      "Hardware-to-cloud connectivity",
    ],
  },
  {
    title: "Networking & Infrastructure",
    eyebrow: "04 / DIGITAL FOUNDATIONS",
    description:
      "Reliable infrastructure that connects systems, keeps services running, and supports future growth.",
    features: [
      "Network architecture",
      "Server and cloud management",
      "Monitoring and automation",
      "Infrastructure security",
    ],
  },
];

const CUSTOM_SERVICE = {
  title: "Custom Solutions",
  eyebrow: "05 / BUILT AROUND YOUR IDEA",
  description:
    "We engineer tailored software, hardware, and integrated systems around your unique business requirements.",
  features: [
    "Tailored software solutions",
    "AI and intelligent automation",
    "Hardware and software integration",
    "From prototype to deployment",
  ],
};

// ======================================================
// DEVICE MODELS
// ======================================================

function LaptopModel() {
  const websiteTexture = useMemo(() => createWebsiteTexture(), []);

  return (
    <group>
      {/* Laptop base */}
      <mesh position={[0, -0.3, 0]}>
        <boxGeometry args={[2.0, 0.13, 1.25]} />
        <meshStandardMaterial
          color="#A7ADB4"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Keyboard */}
      <mesh position={[0, -0.22, -0.04]}>
        <boxGeometry args={[1.65, 0.015, 0.8]} />
        <meshStandardMaterial color="#242426" />
      </mesh>

      {/* Screen frame */}
      <mesh position={[0, 0.55, -0.53]} rotation={[-0.12, 0, 0]}>
        <boxGeometry args={[1.95, 1.35, 0.09]} />
        <meshStandardMaterial
          color="#A7ADB4"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Website dashboard */}
      <mesh
        position={[0, 0.56, -0.477]}
        rotation={[-0.12, 0, 0]}
      >
        <planeGeometry args={[1.78, 1.17]} />
        <meshBasicMaterial
          map={websiteTexture}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Camera */}
      <mesh position={[0, 1.2, -0.51]}>
        <sphereGeometry args={[0.025, 12, 12]} />
        <meshBasicMaterial color="#171719" />
      </mesh>
    </group>
  );
}

function PhoneModel() {
  const mobileTexture = useMemo(() => createMobileAppTexture(), []);

  return (
    <group>
      {/* Phone body */}
      <mesh>
        <boxGeometry args={[0.9, 1.75, 0.16]} />
        <meshStandardMaterial
          color="#A7ADB4"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Mobile application */}
      <mesh position={[0, 0, 0.085]}>
        <planeGeometry args={[0.79, 1.6]} />
        <meshBasicMaterial
          map={mobileTexture}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Camera */}
      <mesh position={[0, 0.81, 0.095]}>
        <boxGeometry args={[0.2, 0.025, 0.012]} />
        <meshBasicMaterial color="#171719" />
      </mesh>
    </group>
  );
}

function RaspberryPiModel() {
  const ledRef = useRef();

  useFrame(({ clock }) => {
    if (ledRef.current) {
      ledRef.current.material.opacity =
        0.55 + Math.sin(clock.elapsedTime * 4) * 0.4;
    }
  });

  return (
    <group>
      {/* Circuit board */}
      <mesh>
        <boxGeometry args={[1.7, 0.12, 1.3]} />
        <meshStandardMaterial
          color="#315F43"
          metalness={0.35}
          roughness={0.55}
        />
      </mesh>

      {/* Processor */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[0.58, 0.1, 0.58]} />
        <meshStandardMaterial color="#202226" metalness={0.5} />
      </mesh>

      {/* Connectors */}
      {[-0.48, -0.1, 0.28, 0.58].map((x, i) => (
        <mesh key={i} position={[x, 0.1, -0.51]}>
          <boxGeometry args={[0.25, 0.16, 0.28]} />
          <meshStandardMaterial
            color="#A7ADB4"
            metalness={0.8}
            roughness={0.25}
          />
        </mesh>
      ))}

      {/* GPIO pins */}
      {Array.from({ length: 14 }, (_, i) => (
        <mesh key={i} position={[-0.53 + i * 0.08, 0.18, 0.35]}>
          <boxGeometry args={[0.035, 0.16, 0.035]} />
          <meshStandardMaterial color="#D6B56D" metalness={0.85} />
        </mesh>
      ))}

      {/* Circuit components */}
      {[
        [-0.55, -0.1],
        [0.55, -0.1],
        [-0.48, 0.12],
        [0.48, 0.12],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.1, z]}>
          <boxGeometry args={[0.18, 0.05, 0.15]} />
          <meshStandardMaterial color="#171719" />
        </mesh>
      ))}

      {/* Blinking LED */}
      <mesh ref={ledRef} position={[0.65, 0.11, 0.4]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial
          color={ORANGE}
          transparent
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function NetworkSwitchModel() {
  const ledsRef = useRef([]);

  useFrame(({ clock }) => {
    ledsRef.current.forEach((led, index) => {
      if (led) {
        led.material.opacity =
          0.45 +
          Math.abs(Math.sin(clock.elapsedTime * 3 + index)) * 0.55;
      }
    });
  });

  return (
    <group>
      {/* Switch body */}
      <mesh>
        <boxGeometry args={[2.0, 0.48, 1.05]} />
        <meshStandardMaterial
          color="#A7ADB4"
          metalness={0.8}
          roughness={0.28}
        />
      </mesh>

      {/* Front panel */}
      <mesh position={[0, 0, 0.531]}>
        <planeGeometry args={[1.86, 0.35]} />
        <meshBasicMaterial color="#171719" />
      </mesh>

      {/* Ethernet ports and LEDs */}
      {Array.from({ length: 8 }, (_, i) => (
        <group key={i} position={[-0.74 + i * 0.21, 0, 0.538]}>
          <mesh>
            <planeGeometry args={[0.15, 0.16]} />
            <meshBasicMaterial color="#747C86" />
          </mesh>

          <mesh
            ref={(el) => (ledsRef.current[i] = el)}
            position={[0, -0.115, 0.005]}
          >
            <sphereGeometry args={[0.025, 10, 10]} />
            <meshBasicMaterial
              color={i % 3 === 0 ? ORANGE : "#F2F4F7"}
              transparent
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}

      {/* Ventilation */}
      {Array.from({ length: 7 }, (_, i) => (
        <mesh key={i} position={[-0.7 + i * 0.22, 0.245, 0]}>
          <boxGeometry args={[0.04, 0.01, 0.65]} />
          <meshBasicMaterial color="#444950" />
        </mesh>
      ))}
    </group>
  );
}

const DEVICE_COMPONENTS = [
  LaptopModel,
  PhoneModel,
  RaspberryPiModel,
  NetworkSwitchModel,
];

// ======================================================
// ENERGY CORE
// ======================================================

function EnergyCore() {
  const coreRef = useRef();
  const glowRef = useRef();
  const ringRef = useRef();
  const outerRingRef = useRef();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;

    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 2.2) * 0.035;

      coreRef.current.scale.setScalar(pulse);
      coreRef.current.rotation.y = t * 0.18;
      coreRef.current.rotation.x = Math.sin(t * 0.3) * 0.08;
    }

    if (glowRef.current) {
      glowRef.current.material.opacity =
        0.07 + (Math.sin(t * 2) + 1) * 0.035;

      glowRef.current.scale.setScalar(
        1.02 + Math.sin(t * 1.8) * 0.045
      );
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.35;
      ringRef.current.rotation.x =
        Math.PI / 2.6 + Math.sin(t * 0.4) * 0.08;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.y = t * -0.25;
      outerRingRef.current.rotation.x = t * 0.12;
    }
  });

  return (
    <group>
      {/* Main energy sphere */}
      <group ref={coreRef}>
        <mesh>
          <sphereGeometry args={[1.1, 64, 64]} />
          <meshStandardMaterial
            color={ORANGE}
            emissive={ORANGE}
            emissiveIntensity={2.2}
            roughness={0.2}
            metalness={0.3}
          />
        </mesh>

        {/* Glow shell */}
        <mesh ref={glowRef}>
          <sphereGeometry args={[1.3, 48, 48]} />
          <meshBasicMaterial
            color={ORANGE}
            transparent
            opacity={0.1}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>
      </group>

      {/* Metallic ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.15, 0]}>
        <torusGeometry args={[1.55, 0.018, 12, 160]} />
        <meshStandardMaterial
          color="#D9DEE5"
          metalness={0.9}
          roughness={0.2}
          emissive="#777777"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Orange ring */}
      <mesh ref={outerRingRef} rotation={[0.3, 0.2, 0.5]}>
        <torusGeometry args={[1.75, 0.012, 12, 160]} />
        <meshBasicMaterial color={ORANGE} />
      </mesh>

      <pointLight
        color={ORANGE}
        intensity={9}
        distance={9}
        decay={2}
      />
    </group>
  );
}

// ======================================================
// AMBIENT PARTICLES
// ======================================================

function AmbientParticles() {
  const pointsRef = useRef();

  const positions = useMemo(() => {
    const values = [];

    for (let i = 0; i < 180; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.8 + Math.random() * 3.2;
      const height = (Math.random() - 0.5) * 4.5;

      values.push(
        Math.cos(angle) * radius,
        height,
        Math.sin(angle) * radius
      );
    }

    return new Float32Array(values);
  }, []);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;

    pointsRef.current.rotation.y = clock.elapsedTime * 0.025;
    pointsRef.current.rotation.x =
      Math.sin(clock.elapsedTime * 0.15) * 0.035;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#FF9A70"
        size={0.025}
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// ======================================================
// ORBIT TRAILS
// ======================================================

function OrbitTrails() {
  const firstRing = useRef();
  const secondRing = useRef();

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;

    if (firstRing.current) {
      firstRing.current.rotation.z = Math.sin(t * 0.25) * 0.04;
    }

    if (secondRing.current) {
      secondRing.current.rotation.z = Math.cos(t * 0.2) * 0.04;
    }
  });

  return (
    <group>
      <mesh
        ref={firstRing}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[3.15, 1.65, 1]}
      >
        <torusGeometry args={[1, 0.004, 8, 180]} />
        <meshBasicMaterial
          color={ORANGE}
          transparent
          opacity={0.35}
        />
      </mesh>

      <mesh
        ref={secondRing}
        rotation={[Math.PI / 2 + 0.12, 0.2, 0]}
        scale={[3.4, 1.9, 1]}
      >
        <torusGeometry args={[1, 0.003, 8, 180]} />
        <meshBasicMaterial
          color="#A7ADB4"
          transparent
          opacity={0.16}
        />
      </mesh>
    </group>
  );
}

// ======================================================
// ORBIT DEVICE ANIMATION
// ======================================================

function OrbitDevice({ index, Component }) {
  const ref = useRef();

  useFrame(({ clock }) => {
    if (!ref.current) return;

    const time = clock.elapsedTime;

    const angle =
      (time / CYCLE_SECONDS) * Math.PI * 2 +
      Math.PI / 2 +
      (index * Math.PI * 2) / DEVICE_COMPONENTS.length;

    const radiusX = 2.5;
    const radiusZ = 1.25;

    const depth = (Math.sin(angle) + 1) / 2;

    ref.current.position.set(
      Math.cos(angle) * radiusX,
      Math.sin(angle * 2) * 0.12,
      Math.sin(angle) * radiusZ
    );

    // Smaller devices with depth effect
    const scale = 0.65 + depth * 0.25;
    ref.current.scale.setScalar(scale);

    // Gentle device rotation
    ref.current.rotation.y =
      -Math.cos(angle) * 0.16 + time * 0.08;

    ref.current.rotation.x = Math.sin(angle) * 0.06;
    ref.current.rotation.z =
      Math.sin(time * 1.2 + index) * 0.025;
  });

  return (
    <group ref={ref}>
      <Float
        speed={1.1 + index * 0.12}
        floatIntensity={0.14}
        rotationIntensity={0.04}
      >
        <Component />
      </Float>
    </group>
  );
}

// ======================================================
// COMPLETE ORBIT SCENE
// ======================================================

function OrbitScene({ onActiveChange }) {
  const lastActive = useRef(-1);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;

    const phase =
      (time / CYCLE_SECONDS) * Math.PI * 2 + Math.PI / 2;

    let active = 0;
    let maxDepth = -Infinity;

    DEVICE_COMPONENTS.forEach((_, index) => {
      const angle =
        phase + (index * Math.PI * 2) / DEVICE_COMPONENTS.length;

      const depth = Math.sin(angle);

      if (depth > maxDepth) {
        maxDepth = depth;
        active = index;
      }
    });

    if (active !== lastActive.current) {
      lastActive.current = active;
      onActiveChange(active);
    }
  });

  return (
    <>
      <color attach="background" args={["#0B0B0D"]} />

      <ambientLight intensity={1.5} />

      <pointLight
        position={[0, 4, 5]}
        color="#F2F4F7"
        intensity={3}
      />

      <pointLight
        position={[0, 0, 3]}
        color={ORANGE}
        intensity={7}
        distance={12}
      />

      {/* Dynamic environment */}
      <AmbientParticles />
      <OrbitTrails />

      {/* Central energy core */}
      <EnergyCore />

      {/* Orbiting devices */}
      {DEVICE_COMPONENTS.map((Component, index) => (
        <OrbitDevice
          key={index}
          index={index}
          Component={Component}
        />
      ))}
    </>
  );
}

// ======================================================
// SERVICE PANEL
// ======================================================

function ServicePanel({ service, index }) {
  return (
    <div
      key={service.title}
      className="service-panel-enter relative w-full overflow-hidden rounded-2xl border border-[#EB5C29]/40 bg-[#111113]/95 p-6 shadow-[0_0_70px_#EB5C2918] backdrop-blur-xl sm:p-9 lg:p-10"
    >
      {/* Scanning highlight */}
      <div className="service-scan-line pointer-events-none absolute inset-y-0 left-0 w-1/3" />

      {/* Ambient panel glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#EB5C29]/10 blur-[85px]" />

      <div className="relative z-10">
        <p className="text-xs font-semibold tracking-[0.25em] text-[#EB5C29]">
          {service.eyebrow}
        </p>

        <p className="mt-6 text-xs tracking-[0.2em] text-zinc-500">
          SERVICE OVERVIEW / {String(index + 1).padStart(2, "0")}
        </p>

        <h3 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          {service.title}
        </h3>

        <p className="mt-6 max-w-xl text-base leading-8 text-zinc-400">
          {service.description}
        </p>

        <div className="my-8 h-px bg-gradient-to-r from-[#EB5C29]/70 via-white/15 to-transparent" />

        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300">
          What we deliver
        </p>

        <ul className="grid gap-4 sm:grid-cols-2">
          {service.features.map((feature, i) => (
            <li
              key={feature}
              className="service-feature flex items-start gap-3 text-sm leading-6 text-zinc-300"
              style={{ "--feature-delay": `${i * 100}ms` }}
            >
              <span className="mt-1 text-[#EB5C29]">✦</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="mt-9 inline-flex items-center gap-3 rounded-md bg-[#EB5C29] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_35px_#EB5C2940]"
        >
          Discuss a project
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            ↗
          </span>
        </a>

        {/* Service progress */}
        <div className="mt-9 flex items-center gap-2">
          {SERVICES.map((item, i) => (
            <span
              key={item.title}
              className={`h-1 rounded-full transition-all duration-500 ${
                i === index
                  ? "w-10 bg-[#EB5C29]"
                  : "w-4 bg-white/15"
              }`}
            />
          ))}

          <span className="ml-auto text-xs tracking-widest text-zinc-600">
            {String(index + 1).padStart(2, "0")} / 04
          </span>
        </div>
      </div>
    </div>
  );
}

// ======================================================
// MAIN SERVICES SECTION
// ======================================================

export default function ServicesOrbit() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [customOpen, setCustomOpen] = useState(false);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "ArrowRight") {
        setActiveIndex((current) => (current + 1) % SERVICES.length);
        setCustomOpen(false);
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex(
          (current) =>
            (current - 1 + SERVICES.length) % SERVICES.length
        );
        setCustomOpen(false);
      }

      if (event.key === "Escape") {
        setCustomOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const activeService = customOpen
    ? CUSTOM_SERVICE
    : SERVICES[activeIndex];

  const goToService = (direction) => {
    setActiveIndex(
      (current) =>
        (current + direction + SERVICES.length) % SERVICES.length
    );
    setCustomOpen(false);
  };

  return (
    <section
      id="services"
      className="services-section relative isolate overflow-hidden bg-[#0B0B0D] px-5 py-20 text-white sm:px-8 sm:py-28 md:px-12 lg:px-16 lg:py-32"
    >
      {/* Animated background */}
      <div className="services-ambient ambient-glow pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_25%_45%,#EB5C2925_0%,transparent_50%),radial-gradient(ellipse_at_80%_50%,#FFFFFF0A_0%,transparent_45%)]" />

      {/* Floating decorative light */}
      <div className="services-light services-light-one pointer-events-none absolute -left-40 top-1/4 -z-10 h-96 w-96 rounded-full bg-[#EB5C29]/10 blur-[120px]" />

      <div className="services-light services-light-two pointer-events-none absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#EB5C29]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-[1600px]">
        {/* Section heading */}
        <div className="services-heading mb-8 max-w-3xl lg:mb-0">
          <p className="text-xs font-semibold tracking-[0.35em] text-[#EB5C29]">
            ENGINEERED TO CONNECT
          </p>

          <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            One core.
            <br />
            <span className="text-zinc-500">
              Infinite possibilities.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400">
            Explore the technologies we bring together to turn ambitious
            ideas into practical, connected solutions.
          </p>
        </div>

        {/* Main layout */}
        <div className="grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          {/* Orbit scene */}
          <div className="relative h-[480px] min-w-0 sm:h-[560px] lg:h-[620px]">
            {/* Background glow behind Canvas */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EB5C29]/10 blur-[90px] sm:h-[420px] sm:w-[420px]" />

            <Canvas
              camera={{
                position: [0, 0, 11],
                fov: 34,
              }}
              dpr={[1, 1.5]}
              gl={{
                antialias: true,
                alpha: true,
              }}
            >
              <OrbitScene
                onActiveChange={(index) => {
                  setActiveIndex(index);
                  setCustomOpen(false);
                }}
              />
            </Canvas>

            {/* Orbit label */}
            <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] tracking-[0.3em] text-zinc-600 sm:text-xs">
              <span className="mr-2 text-[#EB5C29]">●</span>
              360° TECHNOLOGY ECOSYSTEM
            </div>

            {/* Decorative corner labels */}
            <div className="pointer-events-none absolute left-3 top-5 text-[9px] tracking-[0.2em] text-zinc-700 sm:left-6">
              STACKENZO / SYSTEM 01
            </div>

            <div className="pointer-events-none absolute right-3 top-5 text-[9px] tracking-[0.2em] text-zinc-700 sm:right-6">
              LIVE ORBIT
              <span className="ml-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#EB5C29]" />
            </div>
          </div>

          {/* Service information */}
          <div className="relative z-10 lg:-mt-12">
            <ServicePanel
              service={activeService}
              index={customOpen ? SERVICES.length : activeIndex}
            />

            {/* Custom solutions */}
            <button
              type="button"
              onClick={() => setCustomOpen((open) => !open)}
              className={`custom-service-button mt-5 w-full rounded-xl border p-5 text-left transition-all duration-300 sm:p-6 ${
                customOpen
                  ? "border-[#EB5C29] bg-[#EB5C29]/10"
                  : "border-white/10 bg-white/[0.02] hover:border-[#EB5C29]/60 hover:bg-white/[0.04]"
              }`}
            >
              <span className="flex items-center justify-between gap-4">
                <span>
                  <span className="block text-xs tracking-[0.2em] text-[#EB5C29]">
                    05 / YOUR IDEA, OUR ENGINEERING
                  </span>

                  <span className="mt-2 block text-xl font-semibold text-white">
                    Custom Solutions
                  </span>

                  <span className="mt-2 block text-sm leading-6 text-zinc-400">
                    Unique challenge? Let's engineer something specifically
                    for your needs.
                  </span>
                </span>

                <span className="text-2xl text-[#EB5C29]">
                  {customOpen ? "−" : "↗"}
                </span>
              </span>
            </button>

            {/* Navigation controls */}
            <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-6">
              <div>
                <p className="text-[10px] tracking-[0.25em] text-zinc-600">
                  EXPLORE SERVICES
                </p>

                <p className="mt-1 text-sm text-zinc-400">
                  Use arrows to navigate
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => goToService(-1)}
                  aria-label="Previous service"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-xl transition-all duration-300 hover:-translate-x-1 hover:border-[#EB5C29] hover:bg-[#EB5C29]/10 hover:text-[#EB5C29] active:scale-95"
                >
                  ←
                </button>

                <button
                  type="button"
                  onClick={() => goToService(1)}
                  aria-label="Next service"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 text-xl transition-all duration-300 hover:translate-x-1 hover:border-[#EB5C29] hover:bg-[#EB5C29]/10 hover:text-[#EB5C29] active:scale-95"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom technical label */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-6">
          <p className="text-[10px] tracking-[0.25em] text-zinc-700">
            STACKENZO PRIVATE LIMITED
          </p>

          <p className="text-[10px] tracking-[0.25em] text-zinc-700">
            ENGINEERING THE NEXT POSSIBILITY
          </p>
        </div>
      </div>
    </section>
  );
}
