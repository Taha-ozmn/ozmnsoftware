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
import { QrMenuScene } from '../scenes/QrMenuScene';
import { CustomSoftwareScene } from '../scenes/CustomSoftwareScene';
import { CTAScene } from '../scenes/CTAScene';
import { siteConfig } from '../config/site';

type ExperienceCanvasProps = {
  reducedMotion: boolean;
  isMobile: boolean;
};

export function ExperienceCanvas({ reducedMotion, isMobile }: ExperienceCanvasProps) {
  const particleCount = useMemo(() => {
    if (!siteConfig.enableParticles) return 0;
    if (isMobile) return 140;
    if (reducedMotion) return 200;
    return 420;
  }, [isMobile, reducedMotion]);

  return (
    <div className="canvas-wrap" aria-hidden>
      <Canvas
        dpr={isMobile ? [1, 1.15] : [1, 1.5]}
        camera={{ position: [0, 0.2, 6], fov: 50, near: 0.1, far: 100 }}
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
          <SceneFocus focus={0.05} width={0.14} reducedMotion={reducedMotion}>
            <HeroScene />
          </SceneFocus>
          <SceneFocus focus={0.19} width={0.12} reducedMotion={reducedMotion}>
            <WebScene />
          </SceneFocus>
          <SceneFocus focus={0.33} width={0.12} reducedMotion={reducedMotion}>
            <EcommerceScene />
          </SceneFocus>
          <SceneFocus focus={0.47} width={0.12} reducedMotion={reducedMotion}>
            <MobileScene />
          </SceneFocus>
          <SceneFocus focus={0.61} width={0.12} reducedMotion={reducedMotion}>
            <QrMenuScene />
          </SceneFocus>
          <SceneFocus focus={0.76} width={0.12} reducedMotion={reducedMotion}>
            <CustomSoftwareScene />
          </SceneFocus>
          <SceneFocus focus={0.92} width={0.14} reducedMotion={reducedMotion}>
            <CTAScene />
          </SceneFocus>
        </Suspense>
      </Canvas>
    </div>
  );
}
