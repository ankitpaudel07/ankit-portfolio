/**
 * Hero3D Component
 * 
 * A full-screen 3D scene with an abstract neural network / latent-space geometry that:
 * - Rotates slightly with mouse movement
 * - Has a slow idle animation with floating particles
 * - Uses optimized rendering settings
 * - Falls back to gradient visual if WebGL is unsupported
 */

import { useRef, useEffect, useState, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  Environment,
  ContactShadows,
  Float,
  MeshDistortMaterial,
  useProgress,
  Html,
} from '@react-three/drei';
import * as THREE from 'three';

// ============================================
// NEURAL NETWORK NODE PARTICLES
// ============================================

function NeuralParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  const { positions, linePositions } = useMemo(() => {
    const count = 60;
    const pos = new Float32Array(count * 3);
    const connections: number[] = [];
    const nodePositions: THREE.Vector3[] = [];

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 6;
      const y = (Math.random() - 0.5) * 6;
      const z = (Math.random() - 0.5) * 4;
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      nodePositions.push(new THREE.Vector3(x, y, z));
    }

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < 2.0) {
          connections.push(
            nodePositions[i].x, nodePositions[i].y, nodePositions[i].z,
            nodePositions[j].x, nodePositions[j].y, nodePositions[j].z
          );
        }
      }
    }

    return {
      positions: pos,
      linePositions: new Float32Array(connections),
    };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.03;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.02) * 0.1;
    }
    if (linesRef.current) {
      linesRef.current.rotation.y = state.clock.elapsedTime * 0.03;
      linesRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.02) * 0.1;
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#f97316"
          size={0.05}
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>

      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#ea580c"
          transparent
          opacity={0.25}
        />
      </lineSegments>
    </group>
  );
}

// ============================================
// LATENT SPACE CORE GEOMETRY
// ============================================

interface CoreProps {
  mousePosition: React.MutableRefObject<{ x: number; y: number }>;
}

function LatentSpaceCore({ mousePosition }: CoreProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const idleSpeed = 0.001;

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const targetRotationX = mousePosition.current.y * 0.3;
    const targetRotationY = mousePosition.current.x * 0.5;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotationX,
      delta * 2
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotationY + state.clock.elapsedTime * idleSpeed,
      delta * 2
    );

    if (coreRef.current) {
      coreRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Float
        speed={2}
        rotationIntensity={0.1}
        floatIntensity={0.2}
      >
        {/* Main latent-space sphere */}
        <mesh ref={coreRef} position={[0, 0, 0]}>
          <icosahedronGeometry args={[1.4, 4]} />
          <MeshDistortMaterial
            color="#fff7ed"
            emissive="#ea580c"
            emissiveIntensity={0.5}
            roughness={0.3}
            metalness={0.7}
            distort={0.25}
            speed={1.5}
          />
        </mesh>

        {/* Wireframe overlay */}
        <mesh position={[0, 0, 0]}>
          <icosahedronGeometry args={[1.5, 3]} />
          <meshStandardMaterial
            color="#f97316"
            wireframe
            transparent
            opacity={0.2}
          />
        </mesh>

        {/* Outer orbit ring */}
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[2.0, 0.015, 16, 100]} />
          <meshStandardMaterial
            color="#f97316"
            emissive="#f97316"
            emissiveIntensity={0.5}
            roughness={0.1}
            metalness={1}
            transparent
            opacity={0.4}
          />
        </mesh>

        {/* Second orbit ring */}
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 6, Math.PI / 4, 0]}>
          <torusGeometry args={[2.3, 0.01, 16, 100]} />
          <meshStandardMaterial
            color="#fb923c"
            emissive="#fb923c"
            emissiveIntensity={0.3}
            transparent
            opacity={0.2}
          />
        </mesh>

        {/* Inner glow sphere */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.5, 32, 32]} />
          <meshStandardMaterial
            color="#f97316"
            emissive="#f97316"
            emissiveIntensity={1.0}
            transparent
            opacity={0.15}
          />
        </mesh>

        {/* Small orbiting nodes */}
        {[0, 1, 2, 3, 4].map((i) => (
          <mesh
            key={i}
            position={[
              Math.cos((i / 5) * Math.PI * 2) * 1.8,
              Math.sin((i / 5) * Math.PI * 2) * 0.4,
              Math.sin((i / 5) * Math.PI * 2) * 1.8
            ]}
          >
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial
              color="#f97316"
              emissive="#f97316"
              emissiveIntensity={0.8}
            />
          </mesh>
        ))}
      </Float>

      <ContactShadows
        position={[0, -2, 0]}
        opacity={0.3}
        scale={10}
        blur={2.5}
        far={4}
      />
    </group>
  );
}

// ============================================
// LOADING COMPONENT
// ============================================

function Loader() {
  const { progress, active } = useProgress();

  if (!active) return null;

  return (
    <Html center>
      <div className="flex flex-col items-center justify-center text-orange-600">
        <div className="w-12 h-12 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mb-4" />
        <span className="text-sm font-light tracking-widest">
          {Math.round(progress)}%
        </span>
      </div>
    </Html>
  );
}

// ============================================
// CAMERA CONTROLLER
// ============================================

function CameraController() {
  const { camera } = useThree();

  useEffect(() => {
    camera.position.set(0, 0, 5);
  }, [camera]);

  return null;
}

// ============================================
// MAIN HERO3D COMPONENT
// ============================================

interface Hero3DProps {
  className?: string;
}

export default function Hero3D({ className = '' }: Hero3DProps) {
  const mousePosition = useRef({ x: 0, y: 0 });
  const [webglSupported, setWebglSupported] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      setWebglSupported(!!gl);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      mousePosition.current.x = ((e.clientX - centerX) / (rect.width / 2));
      mousePosition.current.y = ((e.clientY - centerY) / (rect.height / 2));
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  if (!webglSupported) {
    return (
      <div
        className={`relative w-full h-full bg-gradient-to-b from-orange-50 via-white to-orange-50 ${className}`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-64 h-64 rounded-full bg-gradient-to-br from-orange-500/20 to-amber-400/20 blur-3xl" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="w-48 h-48 mx-auto mb-4 rounded-full bg-gradient-to-br from-orange-100 to-orange-50 border-2 border-orange-500/50 flex items-center justify-center">
              <span className="text-6xl font-bold text-orange-500">AP</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full ${className}`}
    >
      <Canvas
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 5], fov: 50 }}
        style={{ background: '#fffbf5' }}
      >
        <CameraController />

        <ambientLight intensity={0.6} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1.2}
          castShadow
        />
        <pointLight position={[-5, 5, -5]} intensity={0.4} color="#f97316" />
        <pointLight position={[5, -5, 5]} intensity={0.3} color="#f59e0b" />
        <pointLight position={[0, 3, 3]} intensity={0.2} color="#fb923c" />

        <Environment preset="sunset" />

        <NeuralParticles />
        <LatentSpaceCore mousePosition={mousePosition} />

        <Loader />
      </Canvas>
    </div>
  );
}
