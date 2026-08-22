import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type LoadingScreenProps = {
  onDone: () => void;
};

export default function LoadingScreen({ onDone }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const duration = 2800;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        window.setTimeout(onDone, 700);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onDone]);

  return (
    <AnimatePresence>
      {!leaving ? (
        <motion.div
          className="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(14px)', scale: 1.015 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="splash-glow splash-glow-a" aria-hidden />
          <div className="splash-glow splash-glow-b" aria-hidden />
          <div className="splash-grain" aria-hidden />

          <div className="splash-orbit" aria-hidden>
            <span className="splash-ring splash-ring-a" />
            <span className="splash-ring splash-ring-b" />
            <span className="splash-ring splash-ring-c" />
            <span className="splash-core" />
          </div>

          <div className="splash-content">
            <motion.p
              className="splash-kicker"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7 }}
            >
              CINEMATIC DIGITAL EXPERIENCE
            </motion.p>

            <motion.h1
              className="splash-brand"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              OZMN
              <span>SOFTWARE</span>
            </motion.h1>

            <motion.p
              className="splash-tag"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.7 }}
            >
              Web · E-ticaret · Mobil · QR Menü · Özel Yazılım
            </motion.p>

            <div className="splash-progress">
              <div className="splash-progress-track">
                <motion.div
                  className="splash-progress-fill"
                  style={{ scaleX: progress / 100 }}
                />
              </div>
              <div className="splash-progress-meta">
                <span>Yükleniyor</span>
                <span className="splash-percent">{String(progress).padStart(2, '0')}%</span>
              </div>
            </div>

            <motion.p
              className="splash-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: progress > 55 ? 1 : 0 }}
              transition={{ duration: 0.5 }}
            >
              Açılıştan sonra aşağı kaydırarak deneyimi keşfedin
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
