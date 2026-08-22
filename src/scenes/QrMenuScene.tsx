import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { scenePositions } from '../data/experience';
import { palette } from '../theme/palette';

export function QrMenuScene() {
  const group = useRef<Group>(null);
  const phone = useRef<Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = Math.sin(t * 0.2) * 0.12;
    }
    if (phone.current) {
      phone.current.rotation.y = 0.25 + Math.sin(t * 0.4) * 0.08;
      phone.current.position.y = Math.sin(t * 0.55) * 0.06;
    }
  });

  return (
    <group position={scenePositions.qr} ref={group}>
      {/* Table surface hint */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.15, 0]}>
        <circleGeometry args={[1.6, 48]} />
        <meshStandardMaterial color="#121c2c" metalness={0.3} roughness={0.55} />
      </mesh>

      {/* Stand / QR plate */}
      <mesh position={[-0.85, -0.55, 0.2]}>
        <boxGeometry args={[0.7, 0.9, 0.06]} />
        <meshStandardMaterial
          color={palette.surface}
          emissive={palette.emissiveEco}
          emissiveIntensity={0.35}
        />
      </mesh>
      <mesh position={[-0.85, -0.35, 0.24]}>
        <planeGeometry args={[0.38, 0.38]} />
        <meshBasicMaterial color="#0a1220" />
      </mesh>
      {/* QR-like grid */}
      {Array.from({ length: 16 }).map((_, i) => {
        const x = (i % 4) * 0.08 - 0.12;
        const y = Math.floor(i / 4) * 0.08 - 0.12;
        return (
          <mesh key={i} position={[-0.85 + x, -0.35 + y, 0.245]}>
            <boxGeometry args={[0.055, 0.055, 0.01]} />
            <meshBasicMaterial color={i % 3 === 0 ? palette.aqua : '#e8f6ff'} />
          </mesh>
        );
      })}

      {/* Phone showing menu */}
      <group ref={phone} position={[0.7, -0.1, 0.3]}>
        <mesh>
          <boxGeometry args={[0.7, 1.35, 0.08]} />
          <meshStandardMaterial color="#0a0e16" metalness={0.75} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.02, 0.045]}>
          <planeGeometry args={[0.58, 1.15]} />
          <meshStandardMaterial
            color="#071018"
            emissive={palette.emissiveWeb}
            emissiveIntensity={0.55}
          />
        </mesh>
        <mesh position={[0, 0.4, 0.05]}>
          <planeGeometry args={[0.45, 0.12]} />
          <meshBasicMaterial color={palette.aqua} />
        </mesh>
        {[0.15, -0.05, -0.25].map((y) => (
          <mesh key={y} position={[0, y, 0.05]}>
            <planeGeometry args={[0.45, 0.14]} />
            <meshBasicMaterial color="#14304a" />
          </mesh>
        ))}
      </group>

      {/* Floating dish cards */}
      <mesh position={[1.5, 0.7, -0.2]} rotation={[0.2, -0.4, 0.1]}>
        <boxGeometry args={[0.55, 0.35, 0.03]} />
        <meshStandardMaterial
          color={palette.surface}
          emissive={palette.sky}
          emissiveIntensity={0.3}
        />
      </mesh>
      <mesh position={[-1.5, 0.5, -0.15]} rotation={[-0.15, 0.35, -0.1]}>
        <boxGeometry args={[0.5, 0.3, 0.03]} />
        <meshStandardMaterial
          color={palette.surface}
          emissive={palette.aqua}
          emissiveIntensity={0.28}
        />
      </mesh>
    </group>
  );
}
