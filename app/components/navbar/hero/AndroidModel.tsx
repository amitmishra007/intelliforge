"use client";

import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Html,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";

/* ------------------------------------------------------ */
/* CONFIG */
/* ------------------------------------------------------ */

const ANDROID_END_X = 0.9;
const GAP = 1.4;

/* ------------------------------------------------------ */
/* ANDROID */
/* ------------------------------------------------------ */

function Android() {
  const { scene } = useGLTF("/models/AndroidRobot.glb");

  const parentRef = useRef<THREE.Group>(null);
  const spinRef = useRef<THREE.Group>(null);

  const centeredScene = useMemo(() => {
    const cloned = scene.clone();

    const box = new THREE.Box3().setFromObject(cloned);
    const center = box.getCenter(new THREE.Vector3());

    cloned.position.sub(center);

    return cloned;
  }, [scene]);

  useFrame((state) => {
    if (!parentRef.current || !spinRef.current) return;

    const t = state.clock.elapsedTime;

    const raw = Math.min(t * 0.6, 1);
    const progress = 1 - Math.pow(1 - raw, 3);

    const startX = 3.5;

    parentRef.current.position.x = startX + (ANDROID_END_X - startX) * progress;

    parentRef.current.position.y = -0.25 + Math.sin(t * 1.4) * 0.08;

    parentRef.current.position.z = Math.sin(t * 0.6) * 0.12;

    parentRef.current.rotation.z = -Math.PI / 4;

    spinRef.current.rotation.y += 0.015;

    // Fixed pulse
    const scalePulse = 1 + Math.sin(t * 1.2) * 0.02;
    parentRef.current.scale.setScalar(3.78 * scalePulse);
  });

  return (
    <group ref={parentRef}>
      <group ref={spinRef}>
        <primitive object={centeredScene} />
      </group>
    </group>
  );
}

/* ------------------------------------------------------ */
/* APPLE */
/* ------------------------------------------------------ */

function Apple() {
  const { scene } = useGLTF("/models/apple_logo.glb");

  const ref = useRef<THREE.Group>(null);

  const centeredScene = useMemo(() => {
    const cloned = scene.clone();

    const box = new THREE.Box3().setFromObject(cloned);
    const center = box.getCenter(new THREE.Vector3());

    cloned.position.sub(center);

    return cloned;
  }, [scene]);

  useFrame((state) => {
    if (!ref.current) return;

    const t = state.clock.elapsedTime;

    const raw = Math.min(t * 0.9, 1);
    const progress = 1 - Math.pow(1 - raw, 3);

    const startY = 2.5;
    const endY = -0.05;

    ref.current.position.y =
      startY + (endY - startY) * progress + Math.sin(t * 0.9) * 0.05;

    ref.current.position.x = ANDROID_END_X - GAP;
    ref.current.position.z = Math.cos(t * 0.5) * 0.08;

    ref.current.rotation.y -= 0.0088;

    const scalePulse = 1 + Math.sin(t * 1.1 + Math.PI) * 0.02;

    ref.current.scale.setScalar(6.2 * scalePulse);
  });

  return <primitive ref={ref} object={centeredScene} />;
}

/* ------------------------------------------------------ */
/* LOADER */
/* ------------------------------------------------------ */

function Loader() {
  return (
    <Html center>
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-amber-400 border-t-transparent" />
    </Html>
  );
}

/* ------------------------------------------------------ */
/* SCENE */
/* ------------------------------------------------------ */

export default function AndroidModel() {
  return (
    <Canvas
      camera={{
        position: [0, 0.2, 5.5],
        fov: 42,
      }}
      dpr={[1, 2]}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
      onCreated={({ scene }) => {
        scene.environmentIntensity = 1.2;
      }}
    >
      {/* Environment */}
      <Environment preset="city" />

      {/* Fog */}
      <fog attach="fog" args={["#0b0f19", 6, 12]} />

      {/* Lights */}
      <ambientLight intensity={0.6} />

      <directionalLight position={[3, 4, 2]} intensity={2.2} />

      <pointLight position={[-2, 2, 2]} intensity={2} color="#34d399" />

      <pointLight position={[2, 2, 2]} intensity={2} color="#ffffff" />

      <pointLight position={[0, -3, -2]} intensity={1.4} color="#d4af37" />

      <Suspense fallback={<Loader />}>
        <group position={[0, -0.2, 0]}>
          <Android />
          <Apple />

          <ContactShadows
            position={[0, -1.2, 0]}
            opacity={0.4}
            scale={10}
            blur={2.5}
            far={4}
          />
        </group>
      </Suspense>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 2}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
}

/* ------------------------------------------------------ */
/* PRELOAD */
/* ------------------------------------------------------ */

useGLTF.preload("/models/AndroidRobot.glb");
useGLTF.preload("/models/apple_logo.glb");
