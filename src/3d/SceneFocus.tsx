import { useRef, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { progressStore } from '../store/progressStore';

type SceneFocusProps = {
  children: ReactNode;
  /** Progress center where scene is most visible */
  focus: number;
  /** Half-width of visibility window */
  width?: number;
  reducedMotion?: boolean;
};

export function SceneFocus({
  children,
  focus,
  width = 0.16,
  reducedMotion = false,
}: SceneFocusProps) {
  const ref = useRef<Group>(null);

  useFrame((state, delta) => {
    if (!ref.current) return;
    const p = progressStore.get();
    const dist = Math.abs(p - focus);
    const visible = Math.max(0, 1 - dist / width);
    const t = state.clock.elapsedTime;

    const targetScale = 0.92 + visible * 0.1;
    const targetY = reducedMotion ? 0 : Math.sin(t * 0.55 + focus * 8) * 0.04 * visible;
    const damp = 1 - Math.exp(-5 * delta);

    const s = ref.current.scale.x + (targetScale - ref.current.scale.x) * damp;
    ref.current.scale.setScalar(s);
    ref.current.position.y += (targetY - ref.current.position.y) * damp;
    ref.current.visible = visible > 0.02 || dist < width * 1.4;
  });

  return <group ref={ref}>{children}</group>;
}
