import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { DirectionalLight, PointLight } from 'three';
import { progressStore } from '../store/progressStore';
import { palette } from '../theme/palette';

type SceneAtmosphereProps = {
  reducedMotion?: boolean;
};

export function SceneAtmosphere({ reducedMotion = false }: SceneAtmosphereProps) {
  const keyLight = useRef<DirectionalLight>(null);
  const accent = useRef<PointLight>(null);
  const fill = useRef<PointLight>(null);
  const rim = useRef<PointLight>(null);
  const sky = useMemo(() => new THREE.Color(palette.sky), []);
  const aqua = useMemo(() => new THREE.Color(palette.aqua), []);
  const cobalt = useMemo(() => new THREE.Color(palette.cobalt), []);
  const mix = useMemo(() => new THREE.Color(), []);

  useFrame((state) => {
    const p = progressStore.get();
    const t = state.clock.elapsedTime;
    const pulse = reducedMotion ? 0 : Math.sin(t * 0.9) * 0.1;
    const wave = reducedMotion ? 0 : (Math.sin(t * 0.35) + 1) * 0.5;

    mix.copy(sky).lerp(aqua, Math.min(1, p * 1.2));
    if (p > 0.7) {
      mix.lerp(cobalt, (p - 0.7) / 0.3);
    }

    if (keyLight.current) {
      keyLight.current.intensity = 0.95 + pulse;
      keyLight.current.position.x = 4 + Math.sin(t * 0.25) * 0.55;
      keyLight.current.color.setRGB(0.9 + wave * 0.05, 0.94, 1);
    }
    if (accent.current) {
      accent.current.color.copy(mix);
      accent.current.intensity = 0.75 + p * 0.45 + pulse;
      accent.current.position.z = -5 - p * 28;
      accent.current.position.x = -3 + Math.sin(t * 0.4) * 0.6;
    }
    if (fill.current) {
      fill.current.color.copy(aqua).lerp(sky, 1 - p);
      fill.current.intensity = 0.45 + (1 - p) * 0.3 + pulse * 0.5;
      fill.current.position.z = -12 - p * 20;
    }
    if (rim.current) {
      rim.current.intensity = 0.25 + wave * 0.2;
      rim.current.position.y = 2 + Math.sin(t * 0.5) * 0.4;
    }
  });

  return (
    <>
      <color attach="background" args={[palette.bg]} />
      <fog attach="fog" args={[palette.bg, 10, 55]} />
      <ambientLight intensity={0.42} color="#d7ecff" />
      <directionalLight ref={keyLight} position={[4, 6, 3]} intensity={0.95} color="#eef6ff" />
      <pointLight ref={accent} position={[-3, 2, -5]} intensity={0.85} color={palette.sky} />
      <pointLight ref={fill} position={[2, -1, -18]} intensity={0.55} color={palette.aqua} />
      <pointLight ref={rim} position={[0, 2, 2]} intensity={0.3} color={palette.ice} />
    </>
  );
}
