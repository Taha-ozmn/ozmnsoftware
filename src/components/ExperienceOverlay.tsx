import { motion, AnimatePresence, type ReactNode } from 'framer-motion';
import {
  scenes,
  services,
  heroCopy,
  ctaCopy,
  footerCopy,
  navStops,
} from '../data/experience';
import { getWhatsAppUrl, siteConfig } from '../config/site';
import { PriceReveal } from './PriceReveal';
import { MagneticButton } from './MagneticButton';
import { ScrollHint } from './SceneRail';
import { useThrottledProgress } from '../hooks/useProgress';
import { scrollToProgress } from '../utils/scrollTo';
import type { ServiceCopy } from '../data/experience';

function sceneOpacity(progress: number, start: number, end: number) {
  const span = end - start;
  const fadeIn = Math.min(span * 0.35, 0.06);
  const fadeOut = Math.min(span * 0.35, 0.08);
  if (progress < start || progress > end) return 0;

  let opacity = 1;
  // İlk sahne fade-in ile 0 opacity'de başlamasın (boş ilk ekran)
  if (start > 0 && progress < start + fadeIn) {
    opacity = (progress - start) / fadeIn;
  }
  if (progress > end - fadeOut) {
    opacity = Math.min(opacity, (end - progress) / fadeOut);
  }
  return opacity;
}

const ease = [0.22, 1, 0.36, 1] as const;

function PanelContent({
  active,
  children,
  instant = false,
}: {
  active: boolean;
  children: ReactNode;
  instant?: boolean;
}) {
  return (
    <AnimatePresence mode="sync">
      {active ? (
        <motion.div
          className="panel-inner"
          initial={instant ? false : { opacity: 0, y: 36, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }}
          transition={{ duration: instant ? 0.35 : 0.55, ease }}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ServicePanel({
  opacity,
  tag,
  service,
}: {
  opacity: number;
  tag: string;
  service: ServiceCopy;
}) {
  return (
    <section
      className="panel"
      style={{
        opacity: Math.max(opacity, 0.001),
        pointerEvents: opacity > 0.15 ? 'auto' : 'none',
      }}
    >
      <PanelContent active={opacity > 0.18}>
        <p className="scene-tag">{tag}</p>
        <h2>{service.title}</h2>
        <PriceReveal
          value={service.price}
          label={service.priceLabel}
          active={opacity > 0.4}
          quoteOnly={service.quoteOnly}
        />
        <p className="lead">{service.subtitle}</p>
        <p className="body">{service.description}</p>
        {service.platform ? <p className="platform">{service.platform}</p> : null}
        <p className="note">{service.note}</p>
      </PanelContent>
    </section>
  );
}

export function ExperienceOverlay() {
  const progress = useThrottledProgress(36);
  const opacities = scenes.map((s) => sceneOpacity(progress, s.range[0], s.range[1]));
  const [heroO, webO, ecoO, mobO, qrO, customO, ctaO] = opacities;

  const whatsapp = getWhatsAppUrl();
  const mailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent('Yeni Proje — OZMN SOFTWARE')}`;
  const contactStop = navStops.find((s) => s.id === 'contact')?.progress ?? 0.9;
  const servicesStop = navStops.find((s) => s.id === 'web')?.progress ?? 0.14;

  return (
    <div className="overlay">
      <div className="scroll-progress" aria-hidden>
        <motion.div className="scroll-progress-fill" style={{ scaleX: progress }} />
      </div>

      <section
        className="panel panel-hero"
        style={{
          opacity: Math.max(heroO, 0.001),
          pointerEvents: heroO > 0.05 ? 'auto' : 'none',
        }}
      >
        <PanelContent active={heroO > 0.05} instant>
          <div className="hero-panel">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease }}
            >
              {heroCopy.headline}
            </motion.h1>
            <motion.p
              className="sub"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {heroCopy.sub}
            </motion.p>
            <p className="intro-guide">
              Siteyi keşfetmek için <strong>aşağı kaydırın</strong> veya butona tıklayın.
              Her kaydırışta yeni bir hizmet sahnesi açılır.
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="btn primary"
                data-cursor="ENTER"
                onClick={() => scrollToProgress(servicesStop)}
              >
                Hizmetleri Keşfet →
              </button>
              <button
                type="button"
                className="btn ghost"
                data-cursor="VIEW"
                onClick={() => scrollToProgress(contactStop)}
              >
                İletişim
              </button>
            </div>
            <ScrollHint visible={progress < 0.1} />
          </div>
        </PanelContent>
      </section>

      <ServicePanel opacity={webO} tag="SCENE 01 — WEB" service={services.web} />
      <ServicePanel opacity={ecoO} tag="SCENE 02 — E-COMMERCE" service={services.ecommerce} />
      <ServicePanel opacity={mobO} tag="SCENE 03 — MOBILE" service={services.mobile} />
      <ServicePanel opacity={qrO} tag="SCENE 04 — QR MENÜ" service={services.qr} />
      <ServicePanel opacity={customO} tag="SCENE 05 — ÖZEL YAZILIM" service={services.custom} />

      <section
        className="panel cta-panel"
        style={{
          opacity: Math.max(ctaO, 0.001),
          pointerEvents: ctaO > 0.15 ? 'auto' : 'none',
        }}
      >
        <PanelContent active={ctaO > 0.18}>
          <p className="scene-tag">SCENE 06 — İLETİŞİM</p>
          <h2>{ctaCopy.title}</h2>
          <p className="lead">{ctaCopy.subtitle}</p>
          <div className="cta-row">
            <MagneticButton href={mailHref} className="btn primary" cursorLabel="ENTER">
              {ctaCopy.primary}
            </MagneticButton>
            <MagneticButton
              href={whatsapp ?? mailHref}
              className="btn ghost"
              cursorLabel="VIEW"
              external={Boolean(whatsapp)}
            >
              {ctaCopy.secondary}
            </MagneticButton>
          </div>
          <footer className="mini-footer">
            <strong>{footerCopy.brand}</strong>
            <span>{footerCopy.line}</span>
            <span>{footerCopy.rights}</span>
          </footer>
        </PanelContent>
      </section>
    </div>
  );
}
