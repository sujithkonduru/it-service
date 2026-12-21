
import { useMemo } from "react";
import * as THREE from "three";
import { Clone, useGLTF } from "@react-three/drei";
import {
  createWebsiteTexture,
  createMobileAppTexture,
} from "./ScreenTextures";

function normalizeModel(scene, targetSize) {
  const clone = scene.clone(true);
  const bounds = new THREE.Box3().setFromObject(clone);
  const size = bounds.getSize(new THREE.Vector3());
  const center = bounds.getCenter(new THREE.Vector3());

  const maxDimension = Math.max(size.x, size.y, size.z) || 1;
  const scale = targetSize / maxDimension;

  clone.scale.setScalar(scale);
  clone.position.set(
    -center.x * scale,
    -center.y * scale,
    -center.z * scale
  );

  return clone;
}

export function RealHardwareModel({
  path,
  targetSize = 2,
  rotation = [0, 0, 0],
  position = [0, 0, 0],
  screen,
}) {
  const { scene } = useGLTF(path);

  const model = useMemo(
    () => normalizeModel(scene, targetSize),
    [scene, targetSize]
  );

  const texture = useMemo(() => {
    if (screen === "website") return createWebsiteTexture();
    if (screen === "mobile") return createMobileAppTexture();
    return null;
  }, [screen]);

  return (
    <group position={position} rotation={rotation}>
      <Clone object={model} castShadow receiveShadow />

      {/*
        Optional screen overlay.

        These coordinates are relative to the normalized model's
        centered local space. Adjust them for the downloaded model.
      */}
      {texture && screen && (
        <mesh
          position={
            screen === "website"
              ? [0, 0.12, 0.12]
              : [0, 0, 0.12]
          }
          rotation={
            screen === "website"
              ? [-0.12, 0, 0]
              : [0, 0, 0]
          }
        >
          <planeGeometry
            args={
              screen === "website"
                ? [1.15, 0.76]
                : [0.42, 0.86]
            }
          />
          <meshBasicMaterial
            map={texture}
            toneMapped={false}
            side={THREE.DoubleSide}
            polygonOffset
            polygonOffsetFactor={-2}
          />
        </mesh>
      )}
    </group>
  );
}

useGLTF.preload("/models/laptop.glb");
useGLTF.preload("/models/smartphone.glb");
useGLTF.preload("/models/raspberry-pi.glb");
useGLTF.preload("/models/network-switch.glb");
