import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ParticleField = () => {
  const particlesRef = useRef();
  const count = 800;

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const goldColor = new THREE.Color("#B8860B");
    const lightGoldColor = new THREE.Color("#DAA520");

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Square-pattern distribution
      const angle = (i / count) * Math.PI * 2;
      const radius = 8 + Math.random() * 12;
      positions[i3] = Math.cos(angle) * radius * (Math.random() * 0.5 + 0.5);
      positions[i3 + 1] = (Math.random() - 0.5) * 15;
      positions[i3 + 2] =
        Math.sin(angle) * radius * (Math.random() * 0.5 + 0.5);

      // Gold gradient colors
      const color = Math.random() > 0.5 ? goldColor : lightGoldColor;
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    return [positions, colors];
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (particlesRef.current) {
      particlesRef.current.rotation.y = time * 0.05;

      const positions = particlesRef.current.geometry.attributes.position.array;

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const y = positions[i3 + 1];

        // Wave motion
        positions[i3] += Math.sin(time + y * 0.1) * 0.002;
        positions[i3 + 2] += Math.cos(time + y * 0.1) * 0.002;
      }

      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export default ParticleField;
