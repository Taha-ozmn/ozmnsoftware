import { lazy, Suspense, useCallback, useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Nav from './components/Nav';
import { ExperienceOverlay } from './components/ExperienceOverlay';
import { SceneRail } from './components/SceneRail';
import { useExperienceScroll } from './hooks/useExperienceScroll';
import { useNavScrolledFromProgress } from './hooks/useProgress';
import { useIsMobile, usePrefersReducedMotion, useWebGLSupport } from './hooks/useMedia';
import { siteConfig } from './config/site';

const ExperienceCanvas = lazy(() =>
  import('./3d/ExperienceCanvas').then((m) => ({ default: m.ExperienceCanvas })),
);

function App() {
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const webgl = useWebGLSupport();
  const [ready, setReady] = useState(!isMobile);
  useExperienceScroll(ready && siteConfig.enableSmoothScroll && !reducedMotion);
  const scrolled = useNavScrolledFromProgress();
  const onDone = useCallback(() => setReady(true), []);

  return (
    <>
      {!ready && <LoadingScreen onDone={onDone} />}
      <CustomCursor />
      <Nav scrolled={scrolled} />
      {ready ? <SceneRail /> : null}

      {webgl ? (
        <Suspense fallback={<div className="fallback-bg" aria-hidden />}>
          {ready ? (
            <ExperienceCanvas
              reducedMotion={reducedMotion || isMobile}
              isMobile={isMobile}
            />
          ) : (
            <div className="fallback-bg" aria-hidden />
          )}
        </Suspense>
      ) : (
        <div className="fallback-bg" aria-hidden />
      )}

      <div className={`experience ${ready ? 'ready' : ''}`} id="top">
        <div className="scroll-track" aria-hidden>
          <div id="services" className="scroll-mark" style={{ top: '14%' }} />
          <div id="contact" className="scroll-mark" style={{ top: '90%' }} />
        </div>
        <ExperienceOverlay />
      </div>
    </>
  );
}

export default App;
