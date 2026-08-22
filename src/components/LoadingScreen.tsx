import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type LoadingScreenProps = {
  onDone: () => void;
};

export default function LoadingScreen({ onDone }: LoadingScreenProps) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 500);
    const t2 = setTimeout(() => setPhase(2), 1400);
    const t3 = setTimeout(() => {
      setPhase(3);
      onDone();
    }, 2300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onDone]);

  return (
    <AnimatePresence>
      {phase < 3 ? (
        <motion.div
          className="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: 'blur(12px)' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="loader-noise" aria-hidden />
          <div className="loader-streak" aria-hidden />
          <motion.p
            className="loader-brand"
            initial={{ opacity: 0, letterSpacing: '0.4em' }}
            animate={{ opacity: phase >= 0 ? 1 : 0, letterSpacing: '0.18em' }}
            transition={{ duration: 1.1 }}
          >
            OZMN SOFTWARE
          </motion.p>
          <motion.p
            className="loader-sub"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: phase >= 1 ? 0.72 : 0, y: phase >= 1 ? 0 : 8 }}
            transition={{ duration: 0.9 }}
          >
            DIGITAL EXPERIENCES
          </motion.p>
          <div className="loader-bar">
            <motion.div
              className="loader-fill"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: phase >= 2 ? 1 : phase >= 1 ? 0.65 : 0.25 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
