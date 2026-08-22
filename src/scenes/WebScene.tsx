import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { scenePositions } from '../data/experience';
import { palette } from '../theme/palette';

export function WebScene() {
  const group = useRef<Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = Math.sin(t * 0.2) * 0.18 + 0.25;
    group.current.rotation.x = Math.sin(t * 0.15) * 0.05;
  });

  return (
    <group position={scenePositions.web} ref={group}>
      <mesh>
        <boxGeometry args={[2.6, 1.7, 0.08]} />
        <meshStandardMaterial color={palette.surface} metalness={0.45} roughness={0.32} />
      </mesh>
      <mesh position={[0, 0.72, 0.045]}>
        <boxGeometry args={[2.6, 0.22, 0.01]} />
        <meshStandardMaterial color="#121a26" />
      </mesh>
      {[-1.1, -0.9, -0.7].map((x, i) => (
        <mesh key={x} position={[x, 0.72, 0.055]}>
          <circleGeometry args={[0.035, 16]} />
          <meshBasicMaterial color={['#ff6b6b', '#ffd166', '#3ee0c0'][i]} />
        </mesh>
      ))}
      <mesh position={[0, -0.05, 0.05]}>
        <planeGeometry args={[2.35, 1.25]} />
        <meshStandardMaterial
          color="#060b14"
          emissive={palette.emissiveWeb}
          emissiveIntensity={0.55}
        />
      </mesh>
      <mesh position={[-0.55, 0.25, 0.06]}>
        <planeGeometry args={[1.0, 0.35]} />
        <meshBasicMaterial color="#14304a" />
      </mesh>
      <mesh position={[0.7, 0.25, 0.06]}>
        <planeGeometry args={[0.7, 0.35]} />
        <meshBasicMaterial color="#1a4a5c" />
      </mesh>
      <mesh position={[0, -0.25, 0.06]}>
        <planeGeometry args={[2.0, 0.45]} />
        <meshBasicMaterial color="#0e1c2c" />
      </mesh>
      <mesh position={[0.85, -0.55, 0.061]}>
        <planeGeometry args={[0.45, 0.12]} />
        <meshBasicMaterial color={palette.sky} />
      </mesh>
      <mesh position={[1.8, 0.8, 0.4]} rotation={[0.2, 0.4, 0.1]}>
        <boxGeometry args={[0.55, 0.28, 0.04]} />
        <meshStandardMaterial
          color={palette.surface}
          emissive={palette.sky}
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh position={[-1.9, -0.6, 0.3]} rotation={[-0.2, -0.3, 0.15]}>
        <boxGeometry args={[0.45, 0.22, 0.04]} />
        <meshStandardMaterial
          color={palette.surface}
          emissive={palette.aqua}
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
}
