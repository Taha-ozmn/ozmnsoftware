import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { siteConfig } from '../config/site';

export default function CustomCursor() {
  const [label, setLabel] = useState('');
  const [active, setActive] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.35 });
  const rx = useSpring(x, { stiffness: 220, damping: 28, mass: 0.45 });
  const ry = useSpring(y, { stiffness: 220, damping: 28, mass: 0.45 });

  useEffect(() => {
    if (!siteConfig.enableCustomCursor) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    setEnabled(fine);
    if (!fine) return;

    document.documentElement.classList.add('has-custom-cursor');

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest('[data-cursor], a, button');
      if (el) {
        setActive(true);
        setLabel(el.getAttribute('data-cursor') || 'VIEW');
      } else {
        setActive(false);
        setLabel('');
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        className={`cursor-dot ${active ? 'active' : ''}`}
        style={{ left: sx, top: sy, translateX: '-50%', translateY: '-50%' }}
      />
      <motion.div
        className={`cursor-ring ${active ? 'active' : ''}`}
        style={{ left: rx, top: ry, translateX: '-50%', translateY: '-50%' }}
      >
        {active && label ? <span>{label}</span> : null}
      </motion.div>
    </>
  );
}
