import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { scenePositions } from '../data/experience';
import { palette } from '../theme/palette';

export function CustomSoftwareScene() {
  const core = useRef<Group>(null);
  const orbit = useRef<Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (core.current) {
      core.current.rotation.y = t * 0.25;
      core.current.rotation.x = Math.sin(t * 0.2) * 0.15;
    }
    if (orbit.current) {
      orbit.current.rotation.y = -t * 0.35;
      orbit.current.rotation.z = t * 0.12;
    }
  });

  return (
    <group position={scenePositions.custom}>
      <group ref={core}>
        <mesh>
          <icosahedronGeometry args={[0.85, 1]} />
          <meshStandardMaterial
            color={palette.surface}
            emissive={palette.cobalt}
            emissiveIntensity={0.45}
            wireframe
            transparent
            opacity={0.7}
          />
        </mesh>
        <mesh>
          <octahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial
            color={palette.surface}
            emissive={palette.aqua}
            emissiveIntensity={0.55}
            metalness={0.6}
            roughness={0.25}
          />
        </mesh>
      </group>

      <group ref={orbit}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 1.7, Math.sin(a * 1.2) * 0.45, Math.sin(a) * 1.7]}
            >
              <boxGeometry args={[0.35, 0.22, 0.04]} />
              <meshStandardMaterial
                color={palette.surface}
                emissive={i % 2 ? palette.sky : palette.aqua}
                emissiveIntensity={0.4}
              />
            </mesh>
          );
        })}
      </group>

      {/* Dashboard slab */}
      <mesh position={[0, -1.2, 0.4]} rotation={[-0.35, 0.2, 0]}>
        <boxGeometry args={[2.2, 1.1, 0.06]} />
        <meshStandardMaterial
          color="#0d1624"
          emissive={palette.emissiveMobile}
          emissiveIntensity={0.4}
        />
      </mesh>
      <mesh position={[-0.45, -1.05, 0.45]} rotation={[-0.35, 0.2, 0]}>
        <planeGeometry args={[0.8, 0.55]} />
        <meshBasicMaterial color="#1a4568" />
      </mesh>
      <mesh position={[0.55, -1.0, 0.48]} rotation={[-0.35, 0.2, 0]}>
        <planeGeometry args={[0.7, 0.35]} />
        <meshBasicMaterial color={palette.sky} transparent opacity={0.55} />
      </mesh>
    </group>
  );
}
