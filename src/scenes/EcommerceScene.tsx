import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { scenePositions } from '../data/experience';
import { palette } from '../theme/palette';

export function EcommerceScene() {
  const group = useRef<Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.08;
  });

  return (
    <group position={scenePositions.ecommerce}>
      <group ref={group}>
        {Array.from({ length: 5 }).map((_, i) => {
          const a = (i / 5) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * 1.5, Math.sin(a * 1.4) * 0.55, Math.sin(a) * 1.2]}
              rotation={[0.2, a, 0.1]}
            >
              <boxGeometry args={[0.7, 0.95, 0.05]} />
              <meshStandardMaterial
                color={palette.surface}
                emissive={i % 2 ? palette.emissiveEco : palette.emissiveWeb}
                emissiveIntensity={0.22}
                metalness={0.55}
                roughness={0.28}
              />
            </mesh>
          );
        })}
      </group>

      <mesh position={[0, -1.1, 0.4]}>
        <boxGeometry args={[0.9, 0.45, 0.55]} />
        <meshStandardMaterial color="#101820" metalness={0.45} roughness={0.35} />
      </mesh>
      <mesh position={[0, -0.75, 0.55]}>
        <torusGeometry args={[0.22, 0.03, 12, 24]} />
        <meshStandardMaterial color={palette.aqua} emissive={palette.aqua} emissiveIntensity={0.25} />
      </mesh>

      <mesh position={[1.7, 0.1, -0.2]} rotation={[0, -0.5, 0]}>
        <boxGeometry args={[1.1, 0.7, 0.06]} />
        <meshStandardMaterial
          color={palette.surface}
          emissive={palette.emissiveEco}
          emissiveIntensity={0.45}
        />
      </mesh>
      <mesh position={[1.7, 0.1, -0.165]} rotation={[0, -0.5, 0]}>
        <planeGeometry args={[0.9, 0.35]} />
        <meshBasicMaterial color={palette.aqua} transparent opacity={0.4} />
      </mesh>

      {Array.from({ length: 8 }).map((_, i) => (
        <mesh
          key={`d-${i}`}
          position={[
            Math.sin(i * 0.9) * 2.1,
            Math.cos(i * 0.7) * 1.1,
            Math.cos(i) * 1.4,
          ]}
        >
          <sphereGeometry args={[0.04, 10, 10]} />
          <meshBasicMaterial
            color={i % 2 ? palette.sky : palette.aqua}
            transparent
            opacity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}
