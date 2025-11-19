"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, CubeCamera, Environment, Float, Html } from "@react-three/drei";
import { Color, SRGBColorSpace, Vector3 } from "three";
import { Suspense, useMemo } from "react";

function Lights() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
      <pointLight position={[-5, 3, -5]} intensity={0.6} color={"#77c"} />
    </>
  );
}

function Room() {
  const floorColor = useMemo(() => new Color("#111318"), []);
  return (
    <>
      {/* Floor */}
      <mesh receiveShadow rotation-x={-Math.PI / 2} position={[0, -1, 0]}>
        <planeGeometry args={[50, 50]} />
        <meshStandardMaterial color={floorColor} metalness={0.2} roughness={0.7} />
      </mesh>
      {/* Some colorful objects to reflect */}
      <mesh position={[-2.5, 0.25, -1.5]} castShadow receiveShadow>
        <sphereGeometry args={[0.75, 64, 64]} />
        <meshStandardMaterial color={"#f84"} metalness={0.6} roughness={0.2} />
      </mesh>
      <mesh position={[2.75, 0.25, 1.25]} rotation={[0.3, 0.4, 0]} castShadow receiveShadow>
        <torusKnotGeometry args={[0.55, 0.2, 150, 32]} />
        <meshStandardMaterial color={"#5df"} metalness={0.7} roughness={0.15} />
      </mesh>
      <mesh position={[0, -0.99, 0]} rotation-x={-Math.PI / 2} receiveShadow>
        <circleGeometry args={[10, 64]} />
        <meshStandardMaterial color={"#0a0c12"} metalness={0.3} roughness={0.8} />
      </mesh>
    </>
  );
}

function MirrorCube() {
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.2}>
      <CubeCamera resolution={256} frames={Infinity}>
        {(texture) => (
          <mesh castShadow position={[0, 0.5, 0]}>
            <boxGeometry args={[1.5, 1.5, 1.5]} />
            <meshStandardMaterial
              envMap={texture}
              envMapIntensity={1}
              metalness={1}
              roughness={0}
              color={"#ffffff"}
            />
          </mesh>
        )}
      </CubeCamera>
    </Float>
  );
}

export default function Page() {
  return (
    <main
      style={{
        width: "100vw",
        height: "100vh",
        background:
          "radial-gradient(1200px 800px at 70% 20%, #0d1320 0%, #070a12 45%, #05070c 100%)",
        color: "white",
      }}
    >
      <Canvas
        shadows
        camera={{ position: new Vector3(4, 3, 6), fov: 50 }}
        gl={{ antialias: true }}
        onCreated={({ gl }) => {
          gl.setClearColor("#05070c");
          gl.outputColorSpace = SRGBColorSpace;
        }}
      >
        <Suspense fallback={<Html center style={{ color: "white" }}>Loading?</Html>}>
          <Lights />
          <Environment preset="city" />
          <Room />
          <MirrorCube />
          <OrbitControls enableDamping dampingFactor={0.08} minDistance={3} maxDistance={12} />
        </Suspense>
      </Canvas>
      <div
        style={{
          position: "fixed",
          top: 12,
          left: 16,
          padding: "8px 12px",
          borderRadius: 8,
          background: "rgba(0,0,0,0.35)",
          backdropFilter: "blur(6px)",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Inter, Arial",
          userSelect: "none",
        }}
      >
        <strong>Mirror Cube</strong> ? drag to orbit, scroll to zoom
      </div>
    </main>
  );
}

