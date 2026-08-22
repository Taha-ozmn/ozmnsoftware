import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { scenePositions } from '../data/experience';
import { palette } from '../theme/palette';

export function MobileScene() {
  const phone = useRef<Group>(null);

  useFrame((state) => {
    if (!phone.current) return;
    const t = state.clock.elapsedTime;
    phone.current.rotation.y = Math.sin(t * 0.35) * 0.35;
    phone.current.rotation.x = 0.12 + Math.sin(t * 0.25) * 0.05;
    phone.current.position.y = Math.sin(t * 0.5) * 0.08;
  });

  return (
    <group position={scenePositions.mobile}>
      <group ref={phone}>
        <mesh>
          <boxGeometry args={[1.05, 2.15, 0.12]} />
          <meshStandardMaterial color="#080c14" metalness={0.8} roughness={0.18} />
        </mesh>
        <mesh position={[0, 0.02, 0.065]}>
          <planeGeometry args={[0.9, 1.9]} />
          <meshStandardMaterial
            color="#050910"
            emissive={palette.emissiveMobile}
            emissiveIntensity={0.7}
          />
        </mesh>
        <mesh position={[0, 0.95, 0.07]}>
          <boxGeometry args={[0.28, 0.05, 0.01]} />
          <meshStandardMaterial color="#1a2433" />
        </mesh>
        <mesh position={[0, 0.35, 0.07]}>
          <planeGeometry args={[0.7, 0.35]} />
          <meshBasicMaterial color="#1a4568" />
        </mesh>
        <mesh position={[0, -0.15, 0.07]}>
          <planeGeometry args={[0.7, 0.55]} />
          <meshBasicMaterial color="#102638" />
        </mesh>
        <mesh position={[0, -0.7, 0.071]}>
          <planeGeometry args={[0.45, 0.12]} />
          <meshBasicMaterial color={palette.sky} />
        </mesh>
      </group>

      <mesh position={[-1.5, 0.9, 0.4]} rotation={[0, 0.3, 0.15]}>
        <boxGeometry args={[0.7, 0.35, 0.03]} />
        <meshStandardMaterial
          color={palette.surface}
          emissive={palette.sky}
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh position={[1.45, 0.4, 0.2]} rotation={[0, -0.35, -0.1]}>
        <boxGeometry args={[0.6, 0.3, 0.03]} />
        <meshStandardMaterial
          color={palette.surface}
          emissive={palette.aqua}
          emissiveIntensity={0.3}
        />
      </mesh>

      {[
        [1.2, 1.1, -0.3],
        [1.6, -0.3, 0.1],
        [-1.3, -0.8, 0.2],
      ].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshStandardMaterial
            color={i === 1 ? palette.aqua : palette.sky}
            emissive={i === 1 ? palette.aqua : palette.sky}
            emissiveIntensity={0.85}
          />
        </mesh>
      ))}
    </group>
  );
}
