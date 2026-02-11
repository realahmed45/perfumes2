import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

const FloatingBottle = ({ position = [0, 0, 0], scale = 1 }) => {
  const meshRef = useRef();
  const groupRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Gentle rotation
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.3;
    }

    // Floating animation
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(time * 0.8) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <group ref={groupRef} position={position} scale={scale}>
        <group ref={meshRef}>
          {/* Main bottle body - sharp rectangular prism */}
          <mesh position={[0, 0, 0]} castShadow>
            <boxGeometry args={[0.6, 1.8, 0.4]} />
            <meshPhysicalMaterial
              color="#ffffff"
              metalness={0.2}
              roughness={0.1}
              transparent
              opacity={0.7}
              transmission={0.9}
              thickness={0.5}
              clearcoat={1}
              clearcoatRoughness={0.1}
            />
          </mesh>

          {/* Golden liquid inside */}
          <mesh position={[0, -0.3, 0]}>
            <boxGeometry args={[0.5, 1.2, 0.35]} />
            <meshPhysicalMaterial
              color="#B8860B"
              metalness={0.8}
              roughness={0.2}
              transparent
              opacity={0.8}
              emissive="#DAA520"
              emissiveIntensity={0.2}
            />
          </mesh>

          {/* Sharp cap */}
          <mesh position={[0, 1, 0]}>
            <boxGeometry args={[0.5, 0.4, 0.35]} />
            <meshStandardMaterial
              color="#B8860B"
              metalness={1}
              roughness={0.2}
            />
          </mesh>

          {/* Cap top */}
          <mesh position={[0, 1.3, 0]}>
            <boxGeometry args={[0.4, 0.2, 0.3]} />
            <meshStandardMaterial
              color="#8B6914"
              metalness={1}
              roughness={0.1}
            />
          </mesh>

          {/* Label */}
          <mesh position={[0, 0, 0.21]}>
            <planeGeometry args={[0.45, 0.6]} />
            <meshStandardMaterial
              color="#1a1a1a"
              metalness={0.3}
              roughness={0.7}
            />
          </mesh>
        </group>
      </group>
    </Float>
  );
};

export default FloatingBottle;
