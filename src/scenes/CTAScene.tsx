import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { MeshBasicMaterial } from 'three';
import { scenePositions } from '../data/experience';
import { palette } from '../theme/palette';

export function CTAScene() {
  const ringA = useRef<MeshBasicMaterial>(null);
  const ringB = useRef<MeshBasicMaterial>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ringA.current) ringA.current.opacity = 0.28 + Math.sin(t * 1.4) * 0.12;
    if (ringB.current) ringB.current.opacity = 0.14 + Math.cos(t * 1.1) * 0.08;
  });

  return (
    <group position={scenePositions.cta}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.6, 1.62, 80]} />
        <meshBasicMaterial ref={ringA} color={palette.sky} transparent opacity={0.35} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.3, 2.32, 80]} />
        <meshBasicMaterial ref={ringB} color={palette.aqua} transparent opacity={0.18} />
      </mesh>
      <mesh position={[0, 0, -0.5]}>
        <sphereGeometry args={[0.35, 24, 24]} />
        <meshStandardMaterial
          color={palette.surface}
          emissive={palette.emissiveCta}
          emissiveIntensity={0.7}
          metalness={0.65}
          roughness={0.22}
        />
      </mesh>
    </group>
  );
}
