import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { progressStore } from '../store/progressStore';
import { palette } from '../theme/palette';

type ParticlesProps = {
  count?: number;
  mouseInfluence?: boolean;
};

export function Particles({ count = 480, mouseInfluence = true }: ParticlesProps) {
  const ref = useRef<THREE.Points>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const material = useRef<THREE.PointsMaterial>(null);
  const color = useMemo(() => new THREE.Color(palette.ice), []);
  const ink = useMemo(() => new THREE.Color(palette.ice), []);
  const forest = useMemo(() => new THREE.Color(palette.sky), []);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 26;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 2] = -Math.random() * 70;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const p = progressStore.get();
    ref.current.rotation.y = t * 0.02 + p * 0.25;
    ref.current.position.z = p * -2;

    if (material.current) {
      color.copy(ink).lerp(forest, p * 0.7);
      material.current.color.copy(color);
      material.current.opacity = 0.4 + Math.sin(t * 0.7) * 0.1 + p * 0.12;
    }

    if (mouseInfluence) {
      mouse.current.x += (state.pointer.x * 0.18 - mouse.current.x) * 0.045;
      mouse.current.y += (state.pointer.y * 0.12 - mouse.current.y) * 0.045;
      ref.current.rotation.x = mouse.current.y * 0.18;
      ref.current.rotation.z = mouse.current.x * 0.1;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        ref={material}
        transparent
        color={palette.ice}
        size={0.015}
        sizeAttenuation
        depthWrite={false}
        opacity={0.5}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}
