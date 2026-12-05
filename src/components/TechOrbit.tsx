
"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

// Laptop with a website displayed on its screen
function Laptop() {
  return (
    <group scale={1.15}>
      {/* Laptop base */}
      <mesh position={[0, -0.48, 0]} rotation={[-0.12, 0, 0]}>
        <boxGeometry args={[1.9, 0.09, 1.25]} />
        <meshStandardMaterial
          color="#aab4d4"
          metalness={0.85}
          roughness={0.2}
        />
      </mesh>

      {/* Keyboard area */}
      <mesh position={[0, -0.425, -0.05]}>
        <boxGeometry args={[1.5, 0.012, 0.65]} />
        <meshStandardMaterial color="#202944" />
      </mesh>

      {/* Laptop screen frame */}
      <group position={[0, 0.15, -0.55]} rotation={[-0.12, 0, 0]}>
        <mesh>
          <boxGeometry args={[1.9, 1.25, 0.075]} />
          <meshStandardMaterial
            color="#b5c4e8"
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Screen */}
        <mesh position={[0, 0, 0.041]}>
          <planeGeometry args={[1.78, 1.12]} />
          <meshBasicMaterial color="#101b38" />
        </mesh>

        {/* Website header */}
        <mesh position={[0, 0.43, 0.05]}>
          <planeGeometry args={[1.65, 0.08]} />
          <meshBasicMaterial color="#7047ff" />
        </mesh>

        {/* Website hero section */}
        <mesh position={[-0.35, 0.12, 0.052]}>
          <planeGeometry args={[0.85, 0.27]} />
          <meshBasicMaterial color="#253d75" />
        </mesh>

        {/* Website content blocks */}
        {[-0.27, 0, 0.27].map((y, i) => (
          <mesh key={i} position={[0.48, y - 0.08, 0.053]}>
            <planeGeometry args={[0.38, 0.12]} />
            <meshBasicMaterial
              color={i === 0 ? "#38bdf8" : "#52658f"}
            />
          </mesh>
        ))}

        {/* Website bottom cards */}
        {[-0.48, 0, 0.48].map((x, i) => (
          <mesh key={i} position={[x, -0.35, 0.052]}>
            <planeGeometry args={[0.42, 0.22]} />
            <meshBasicMaterial
              color={i === 1 ? "#7047ff" : "#26395f"}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// Smartphone
function Smartphone() {
  return (
    <group rotation={[0.05, -0.2, -0.12]}>
      <mesh>
        <boxGeometry args={[0.48, 0.85, 0.075]} />
        <meshStandardMaterial
          color="#aebce0"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[0, 0, 0.041]}>
        <planeGeometry args={[0.41, 0.75]} />
        <meshBasicMaterial color="#111c39" />
      </mesh>

      <mesh position={[0, 0.2, 0.045]}>
        <planeGeometry args={[0.32, 0.2]} />
        <meshBasicMaterial color="#7047ff" />
      </mesh>

      {[-0.05, -0.17, -0.29].map((y, i) => (
        <mesh key={i} position={[0, y, 0.046]}>
          <planeGeometry args={[0.3, 0.055]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
      ))}
    </group>
  );
}

// Floating tablet / browser interface
function Tablet() {
  return (
    <group rotation={[0.1, 0.2, 0.08]}>
      <mesh>
        <boxGeometry args={[1.05, 0.72, 0.07]} />
        <meshStandardMaterial
          color="#9caed4"
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[0.96, 0.63]} />
        <meshBasicMaterial color="#111c39" />
      </mesh>

      <mesh position={[0, 0.2, 0.045]}>
        <planeGeometry args={[0.85, 0.09]} />
        <meshBasicMaterial color="#7047ff" />
      </mesh>

      {[-0.12, 0.02, 0.16].map((y, i) => (
        <mesh key={i} position={[0, y, 0.046]}>
          <planeGeometry args={[0.7, 0.06]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
      ))}
    </group>
  );
}

// AI technology chip
function AIChip() {
  return (
    <group>
      <mesh>
        <boxGeometry args={[0.65, 0.65, 0.16]} />
        <meshStandardMaterial
          color="#7047ff"
          emissive="#4c22d8"
          emissiveIntensity={1.5}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[0, 0, 0.09]}>
        <boxGeometry args={[0.38, 0.38, 0.025]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#168cff"
          emissiveIntensity={2}
        />
      </mesh>

      {/* Chip connectors */}
      {Array.from({ length: 4 }).map((_, i) => (
        <group key={i} rotation={[0, 0, (Math.PI / 2) * i]}>
          {[-0.2, 0, 0.2].map((x) => (
            <mesh key={x} position={[x, 0.39, 0]}>
              <boxGeometry args={[0.07, 0.2, 0.06]} />
              <meshStandardMaterial color="#a78bfa" metalness={0.7} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function TechObjects() {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;

    group.current.rotation.y += delta * 0.12;
    group.current.rotation.x =
      Math.sin(state.clock.elapsedTime * 0.25) * 0.035;
  });

  return (
    <group ref={group} scale={1.3}>
      {/* Central laptop */}
      <Float speed={1.2} floatIntensity={0.12}>
        <Laptop />
      </Float>

      {/* Smartphone */}
      <Float speed={1.8} floatIntensity={0.3}>
        <group position={[1.8, 0.75, 0.35]}>
          <Smartphone />
        </group>
      </Float>

      {/* Tablet */}
      <Float speed={1.5} floatIntensity={0.25}>
        <group position={[-1.8, 0.8, -0.2]}>
          <Tablet />
        </group>
      </Float>

      {/* AI chip */}
      <Float speed={2} floatIntensity={0.35}>
        <group position={[-1.8, -1, 0.3]}>
          <AIChip />
        </group>
      </Float>

      {/* Cloud infrastructure */}
      <Float speed={1.7} floatIntensity={0.3}>
        <mesh position={[1.7, -1, 0.2]}>
          <dodecahedronGeometry args={[0.42]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={1.4}
            metalness={0.65}
          />
        </mesh>
      </Float>

      {/* Orbit rings */}
      <mesh rotation={[1.1, 0.3, 0.2]}>
        <torusGeometry args={[2.45, 0.009, 12, 120]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#168cff"
          emissiveIntensity={1.5}
        />
      </mesh>

      <mesh rotation={[0.5, 1.1, 0.8]}>
        <torusGeometry args={[2.7, 0.009, 12, 120]} />
        <meshStandardMaterial
          color="#9560ff"
          emissive="#7047ff"
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* Floating data points */}
      {[
        [0, 2.5, 0],
        [2.4, -0.3, 0],
        [-2.4, -0.1, 0],
        [0.4, -2.2, 0.3],
      ].map((position, i) => (
        <mesh
          key={i}
          position={position as [number, number, number]}
        >
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
}

export default function TechOrbit() {
  return (
    <div className="tech-orbit">
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 40 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.5} />

        <pointLight
          position={[4, 4, 5]}
          intensity={3}
          color="#8b5cf6"
        />

        <pointLight
          position={[-4, -2, 3]}
          intensity={2}
          color="#38bdf8"
        />

        <TechObjects />
      </Canvas>
    </div>
  );
}
