import { motion } from 'framer-motion';
import { useThrottledProgress } from '../hooks/useProgress';
import { scrollToProgress } from '../utils/scrollTo';

const stops = [
  { id: 'hero', label: 'Giriş', progress: 0 },
  { id: 'web', label: 'Web', progress: 0.22 },
  { id: 'ecommerce', label: 'E-Ticaret', progress: 0.44 },
  { id: 'mobile', label: 'Mobil', progress: 0.66 },
  { id: 'contact', label: 'İletişim', progress: 0.88 },
] as const;

function activeIndex(progress: number) {
  let idx = 0;
  for (let i = 0; i < stops.length; i++) {
    if (progress + 0.05 >= stops[i].progress) idx = i;
  }
  return idx;
}

export function SceneRail() {
  const progress = useThrottledProgress(24);
  const current = activeIndex(progress);

  return (
    <nav className="scene-rail" aria-label="Sahne navigasyonu">
      {stops.map((stop, i) => (
        <button
          key={stop.id}
          type="button"
          className={`scene-rail-item ${i === current ? 'active' : ''}`}
          aria-label={stop.label}
          aria-current={i === current ? 'true' : undefined}
          data-cursor="VIEW"
          onClick={() => scrollToProgress(stop.progress)}
        >
          <span className="scene-rail-dot" />
          <span className="scene-rail-label">{stop.label}</span>
        </button>
      ))}
    </nav>
  );
}

export function ScrollHint({ visible }: { visible: boolean }) {
  const progress = useThrottledProgress(20);

  if (!visible) return null;

  return (
    <motion.button
      type="button"
      className="scroll-hint-btn"
      data-cursor="ENTER"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      onClick={() => scrollToProgress(Math.min(progress + 0.22, 1))}
    >
      <span className="scroll-hint-mouse" aria-hidden>
        <span className="scroll-hint-wheel" />
      </span>
      <span className="scroll-hint-text">
        Aşağı kaydır
        <strong>veya tıkla</strong>
      </span>
    </motion.button>
  );
}
