
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const ORANGE = "#EB5C29";
const CORE_POSITION = [3.1, 0, -0.8];

const SERVERS = [
  // Left-side servers
  { position: [-8.0, 2.1, -2], scale: 3.0 },
  { position: [-4.5, -0.2, -3.5], scale: 3.7 },
  { position: [-1.0, -0.5, -3.5], scale: 3.3 },
  { position: [-6.0, -1.4, -2.8], scale: 3.5 },

  // Right-side servers — larger and closer
  { position: [10.2, 3.1, -1.5], scale: 2.5 },
  { position: [1.7, 4.2, -4.8], scale: 2.2 },
  { position: [3.9, -1.2, -2.5], scale: 1.7 },
  { position: [11.0, -4.4, -2.2], scale: 1.8 },
];


function ServerRack({ position, scale = 1 }) {
  const lights = [0, 1, 2, 3, 4];
  const ledRefs = useRef([]);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;

    ledRefs.current.forEach((led, index) => {
      if (!led) return;
      led.material.opacity =
        0.5 + (Math.sin(time * 3 + index * 1.7) + 1) * 0.25;
    });
  });

  return (
    <group position={position} scale={scale}>
      {/* Bright orange halo around the entire rack */}
      <mesh scale={[1.18, 1.08, 1.12]}>
        <boxGeometry args={[0.85, 2.3, 0.7]} />
        <meshBasicMaterial
          color="#EB5C29"
          transparent
          opacity={0.16}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>

      {/* Main chassis — brighter metallic finish */}
    
<mesh>
  <boxGeometry args={[0.85, 2.3, 0.7]} />
  <meshStandardMaterial
    color="#171719"
    metalness={0.75}
    roughness={0.28}
  />
</mesh>


      {/* Orange-lit server panels */}
      {lights.map((i) => (
        <group key={i} position={[0, 0.88 - i * 0.43, 0.36]}>
          <mesh>
            <boxGeometry args={[0.7, 0.35, 0.025]} />
            <meshStandardMaterial
              color="#453238"
              emissive="#EB5C29"
              emissiveIntensity={0.35}
              metalness={0.3}
              roughness={0.35}
            />
          </mesh>

          {/* Orange status light */}
          <mesh position={[-0.23, 0, 0.02]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshBasicMaterial
              color="#FF6A2B"
              toneMapped={false}
            />
          </mesh>

          {/* Blinking white-orange LED */}
          <mesh
            ref={(node) => {
              ledRefs.current[i] = node;
            }}
            position={[-0.12, 0, 0.02]}
          >
            <sphereGeometry args={[0.028, 12, 12]} />
            <meshBasicMaterial
              color="#FFD0A8"
              toneMapped={false}
              transparent
              opacity={0.8}
            />
          </mesh>

          {/* Ventilation lines */}
          {[0, 1, 2].map((line) => (
            <mesh
              key={line}
              position={[0.12 + line * 0.08, 0, 0.02]}
            >
              <boxGeometry args={[0.025, 0.19, 0.008]} />
              <meshBasicMaterial color="#8A5A48" />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}


function EnergyCable({ start, end, speed = 0.12, offset = 0 }) {
  const pulseRef = useRef();
  const glowRef = useRef();

  const curve = useMemo(() => {
    const a = new THREE.Vector3(...start);
    const b = new THREE.Vector3(...end);

    const mid = a.clone().lerp(b, 0.5);
    mid.y += a.x < b.x ? 0.45 : -0.35;

    const control1 = new THREE.Vector3(
      a.x * 0.7 + b.x * 0.3,
      a.y + 0.2,
      a.z + 0.2
    );

    const control2 = new THREE.Vector3(
      a.x * 0.25 + b.x * 0.75,
      b.y + 0.15,
      b.z
    );

    return new THREE.CatmullRomCurve3([
      a,
      control1,
      mid,
      control2,
      b,
    ]);
  }, [start, end]);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;

    if (pulseRef.current) {
      // Move the pulse smoothly toward the core.
      const t = (time * speed + offset) % 1;
      pulseRef.current.position.copy(curve.getPointAt(t));
    }

    if (glowRef.current) {
      glowRef.current.material.opacity =
        0.22 + (Math.sin(time * 2 + offset * 10) + 1) * 0.08;
    }
  });

  return (
    <group>
      {/* Fine cable */}
      <mesh>
        <tubeGeometry args={[curve, 100, 0.012, 6, false]} />
        <meshBasicMaterial
          color={ORANGE}
          transparent
          opacity={0.4}
          depthWrite={false}
        />
      </mesh>

      {/* Wider subtle glow around the cable */}
      <mesh ref={glowRef}>
        <tubeGeometry args={[curve, 100, 0.035, 6, false]} />
        <meshBasicMaterial
          color={ORANGE}
          transparent
          opacity={0.3}
          depthWrite={false}
        />
      </mesh>

      {/* Traveling energy pulse */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.055, 12, 12]} />
        <meshBasicMaterial
          color="#FFD0A8"
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function InfrastructureScene() {
  const cables = useMemo(
    () =>
      SERVERS.map((server, i) => ({
        start: [
          server.position[0],
          server.position[1],
          server.position[2] + 0.38,
        ],
        end: [
          CORE_POSITION[0] +
            (server.position[0] < CORE_POSITION[0] ? -0.7 : 0.7),
          CORE_POSITION[1] + (i % 2 === 0 ? 0.12 : -0.12),
          CORE_POSITION[2],
        ],
        speed: 0.08 + (i % 3) * 0.025,
        offset: i * 0.13,
      })),
    []
  );

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight
        position={[0, 4, 3]}
        intensity={2.5}
        color="#FFB17C"
      />

      {/* Background server infrastructure */}
      {SERVERS.map((server, i) => (
        <ServerRack key={i} {...server} />
      ))}

      {/* Cables feed toward the existing HTML energy ball */}
      {cables.map((cable, i) => (
        <EnergyCable key={i} {...cable} />
      ))}

      {/* Subtle light near the cable convergence point */}
      <pointLight
        position={CORE_POSITION}
        color={ORANGE}
        intensity={3}
        distance={5}
      />

      {/* Faint floor grid for depth */}
      <gridHelper
        args={[22, 36, "#482315", "#211610"]}
        position={[0, -2.8, -2]}
      />
    </>
  );
}

export default function ITUniverse() {
  return (
    <div className="absolute inset-0 h-full w-full">
      <Canvas
        camera={{
          position: [0, 0, 12],
          fov: 55,
        }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor("#0B0B0D", 0);
        }}
      >
        <InfrastructureScene />
      </Canvas>
    </div>
  );
}
