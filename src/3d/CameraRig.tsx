import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { cameraPath } from '../data/experience';
import { progressStore } from '../store/progressStore';

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function samplePath(progress: number) {
  const keys = cameraPath;
  const p = Math.min(Math.max(progress, 0), 1);
  let i = 0;
  while (i < keys.length - 1 && keys[i + 1].progress < p) i += 1;
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const span = b.progress - a.progress || 1;
  const t = (p - a.progress) / span;
  // smoother cinematic ease
  const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  return {
    position: [
      lerp(a.position[0], b.position[0], eased),
      lerp(a.position[1], b.position[1], eased),
      lerp(a.position[2], b.position[2], eased),
    ] as [number, number, number],
    lookAt: [
      lerp(a.lookAt[0], b.lookAt[0], eased),
      lerp(a.lookAt[1], b.lookAt[1], eased),
      lerp(a.lookAt[2], b.lookAt[2], eased),
    ] as [number, number, number],
  };
}

type CameraRigProps = {
  reducedMotion?: boolean;
};

export function CameraRig({ reducedMotion = false }: CameraRigProps) {
  const look = useMemo(() => new THREE.Vector3(), []);
  const currentPos = useRef(new THREE.Vector3(0, 0.2, 6));
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));
  const pointer = useRef({ x: 0, y: 0 });
  const fovBase = useRef(50);

  useFrame((state, delta) => {
    const progress = progressStore.get();
    const sample = samplePath(progress);
    const damp = reducedMotion ? 1 : 1 - Math.exp(-4.2 * delta);

    currentPos.current.x = lerp(currentPos.current.x, sample.position[0], damp);
    currentPos.current.y = lerp(currentPos.current.y, sample.position[1], damp);
    currentPos.current.z = lerp(currentPos.current.z, sample.position[2], damp);

    currentLook.current.x = lerp(currentLook.current.x, sample.lookAt[0], damp);
    currentLook.current.y = lerp(currentLook.current.y, sample.lookAt[1], damp);
    currentLook.current.z = lerp(currentLook.current.z, sample.lookAt[2], damp);

    if (!reducedMotion) {
      pointer.current.x += (state.pointer.x * 0.22 - pointer.current.x) * 0.06;
      pointer.current.y += (state.pointer.y * 0.14 - pointer.current.y) * 0.06;
    }

    state.camera.position.set(
      currentPos.current.x + pointer.current.x,
      currentPos.current.y + pointer.current.y,
      currentPos.current.z,
    );

    look.set(
      currentLook.current.x + pointer.current.x * 0.4,
      currentLook.current.y + pointer.current.y * 0.28,
      currentLook.current.z,
    );
    state.camera.lookAt(look);

    // subtle FOV breathing by scene depth
    const targetFov = 48 + progress * 6 + Math.sin(state.clock.elapsedTime * 0.35) * 0.35;
    fovBase.current = lerp(fovBase.current, targetFov, damp);
    if ('fov' in state.camera) {
      (state.camera as THREE.PerspectiveCamera).fov = fovBase.current;
      (state.camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    }
  });

  return null;
}
