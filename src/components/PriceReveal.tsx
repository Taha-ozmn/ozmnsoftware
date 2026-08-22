import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

type PriceRevealProps = {
  value: number;
  label: string;
  active: boolean;
  quoteOnly?: boolean;
};

export function PriceReveal({ value, label, active, quoteOnly = false }: PriceRevealProps) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active || quoteOnly || value <= 0) {
      setDisplay(0);
      return;
    }

    const duration = 1100;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      setDisplay(Math.round(value * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value, quoteOnly]);

  const text =
    quoteOnly || value <= 0
      ? label
      : label.includes('+')
        ? `${display.toLocaleString('tr-TR')}+ TL`
        : `${display.toLocaleString('tr-TR')} TL`;

  return (
    <motion.p
      className={`price ${quoteOnly ? 'price-quote' : ''}`}
      initial={false}
      animate={
        active
          ? { opacity: 1, filter: 'blur(0px)', scale: 1, y: 0 }
          : { opacity: 0, filter: 'blur(14px)', scale: 0.94, y: 12 }
      }
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {text}
    </motion.p>
  );
}
