"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, TorusKnot } from "@react-three/drei";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";

function Orb() {
  const mesh = useRef<Mesh>(null);
  useFrame((state, delta) => {
    if (mesh.current) {
      mesh.current.rotation.y += delta * 0.16;
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.12;
    }
  });
  return <Float speed={1.5} rotationIntensity={0.35} floatIntensity={0.55}>
    <Sphere ref={mesh} args={[1.35, 96, 96]} scale={1.08}>
      <MeshDistortMaterial color="#9178ff" roughness={0.12} metalness={0.72} distort={0.42} speed={2.2} />
    </Sphere>
    <TorusKnot args={[1.8, 0.018, 220, 12, 2, 5]} rotation={[0.7, 0.2, 0]}>
      <meshStandardMaterial color="#b9aaff" metalness={0.9} roughness={0.2} />
    </TorusKnot>
    <TorusKnot args={[2.05, 0.009, 220, 10, 3, 4]} rotation={[1.2, 0.4, 0.7]}>
      <meshStandardMaterial color="#5de4d0" metalness={0.8} roughness={0.25} />
    </TorusKnot>
  </Float>;
}
export default function Scene() {
  return <div className="scene" aria-label="Abstract animated 3D violet orb">
    <Canvas camera={{ position: [0, 0, 5.7], fov: 42 }} dpr={[1, 1.6]}>
      <ambientLight intensity={1.5} />
      <directionalLight position={[4, 5, 5]} intensity={3} color="#ffffff" />
      <pointLight position={[-4, -2, 1]} intensity={18} color="#6955ff" />
      <pointLight position={[3, 2, -2]} intensity={12} color="#5de4d0" />
      <Suspense fallback={null}><Orb /></Suspense>
    </Canvas>
  </div>;
}
