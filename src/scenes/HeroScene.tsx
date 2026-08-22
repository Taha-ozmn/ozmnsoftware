import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group, MeshStandardMaterial } from 'three';
import { scenePositions } from '../data/experience';
import { palette } from '../theme/palette';

export function HeroScene() {
  const group = useRef<Group>(null);
  const wire = useRef<MeshStandardMaterial>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = Math.sin(t * 0.15) * 0.08;
    group.current.position.y = Math.sin(t * 0.4) * 0.05;
    if (wire.current) {
      wire.current.emissiveIntensity = 0.4 + Math.sin(t * 1.2) * 0.15;
    }
  });

  return (
    <group position={scenePositions.hero} ref={group}>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.4, 0]}>
        <ringGeometry args={[2.2, 2.22, 64]} />
        <meshBasicMaterial color={palette.sky} transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.4, 0]}>
        <ringGeometry args={[2.55, 2.57, 64]} />
        <meshBasicMaterial color={palette.aqua} transparent opacity={0.18} />
      </mesh>
      <mesh position={[0, 0, -1.5]}>
        <icosahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial
          ref={wire}
          color={palette.surface}
          emissive={palette.emissiveHero}
          emissiveIntensity={0.45}
          wireframe
          transparent
          opacity={0.6}
        />
      </mesh>
      <mesh position={[1.8, 0.6, -0.5]} rotation={[0.4, 0.8, 0.2]}>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial
          color={palette.surface}
          emissive={palette.cobalt}
          emissiveIntensity={0.2}
          metalness={0.75}
          roughness={0.22}
        />
      </mesh>
      <mesh position={[-1.7, -0.4, -0.8]} rotation={[0.2, -0.5, 0.4]}>
        <octahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial
          color={palette.surface}
          emissive={palette.aqua}
          emissiveIntensity={0.35}
        />
      </mesh>
    </group>
  );
}
