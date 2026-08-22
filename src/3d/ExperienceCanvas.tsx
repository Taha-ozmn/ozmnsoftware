import { Canvas } from '@react-three/fiber';
import { Suspense, useMemo } from 'react';
import { CameraRig } from './CameraRig';
import { Particles } from './Particles';
import { SceneAtmosphere } from './SceneAtmosphere';
import { SceneFocus } from './SceneFocus';
import { HeroScene } from '../scenes/HeroScene';
import { WebScene } from '../scenes/WebScene';
import { EcommerceScene } from '../scenes/EcommerceScene';
import { MobileScene } from '../scenes/MobileScene';
import { CTAScene } from '../scenes/CTAScene';
import { siteConfig } from '../config/site';

type ExperienceCanvasProps = {
  reducedMotion: boolean;
  isMobile: boolean;
};

export function ExperienceCanvas({ reducedMotion, isMobile }: ExperienceCanvasProps) {
  const particleCount = useMemo(() => {
    if (!siteConfig.enableParticles) return 0;
    if (isMobile) return 160;
    if (reducedMotion) return 220;
    return 480;
  }, [isMobile, reducedMotion]);

  return (
    <div className="canvas-wrap" aria-hidden>
      <Canvas
        dpr={isMobile ? [1, 1.15] : [1, 1.5]}
        camera={{ position: [0, 0.2, 6], fov: 50, near: 0.1, far: 80 }}
        gl={{
          antialias: !isMobile,
          powerPreference: 'high-performance',
          alpha: false,
          stencil: false,
          depth: true,
        }}
        performance={{ min: 0.6 }}
      >
        <Suspense fallback={null}>
          <SceneAtmosphere reducedMotion={reducedMotion} />
          <CameraRig reducedMotion={reducedMotion} />
          {particleCount > 0 ? (
            <Particles
              count={particleCount}
              mouseInfluence={!isMobile && !reducedMotion}
            />
          ) : null}
          <SceneFocus focus={0.08} width={0.22} reducedMotion={reducedMotion}>
            <HeroScene />
          </SceneFocus>
          <SceneFocus focus={0.29} width={0.18} reducedMotion={reducedMotion}>
            <WebScene />
          </SceneFocus>
          <SceneFocus focus={0.51} width={0.18} reducedMotion={reducedMotion}>
            <EcommerceScene />
          </SceneFocus>
          <SceneFocus focus={0.73} width={0.18} reducedMotion={reducedMotion}>
            <MobileScene />
          </SceneFocus>
          <SceneFocus focus={0.92} width={0.16} reducedMotion={reducedMotion}>
            <CTAScene />
          </SceneFocus>
        </Suspense>
      </Canvas>
    </div>
  );
}
