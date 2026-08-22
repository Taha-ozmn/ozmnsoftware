import { motion, AnimatePresence } from 'framer-motion';
import { scenes, services, heroCopy, ctaCopy, footerCopy } from '../data/experience';
import { getWhatsAppUrl, siteConfig } from '../config/site';
import { PriceReveal } from './PriceReveal';
import { MagneticButton } from './MagneticButton';
import { ScrollHint } from './SceneRail';
import { useThrottledProgress } from '../hooks/useProgress';
import { scrollToProgress } from '../utils/scrollTo';

function sceneOpacity(progress: number, start: number, end: number) {
  const fadeIn = Math.min((end - start) * 0.35, 0.07);
  const fadeOut = Math.min((end - start) * 0.35, 0.09);
  if (progress < start || progress > end) return 0;
  if (progress < start + fadeIn) return (progress - start) / fadeIn;
  if (progress > end - fadeOut) return (end - progress) / fadeOut;
  return 1;
}

const ease = [0.22, 1, 0.36, 1] as const;

function PanelContent({
  active,
  children,
}: {
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <AnimatePresence mode="sync">
      {active ? (
        <motion.div
          className="panel-inner"
          initial={{ opacity: 0, y: 36, filter: 'blur(12px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }}
          transition={{ duration: 0.55, ease }}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function ExperienceOverlay() {
  const progress = useThrottledProgress(36);
  const heroO = sceneOpacity(progress, scenes[0].range[0], scenes[0].range[1]);
  const webO = sceneOpacity(progress, scenes[1].range[0], scenes[1].range[1]);
  const ecoO = sceneOpacity(progress, scenes[2].range[0], scenes[2].range[1]);
  const mobO = sceneOpacity(progress, scenes[3].range[0], scenes[3].range[1]);
  const ctaO = sceneOpacity(progress, scenes[4].range[0], scenes[4].range[1]);

  const whatsapp = getWhatsAppUrl();
  const mailHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent('Yeni Proje — OZMN SOFTWARE')}`;

  return (
    <div className="overlay">
      <div className="scroll-progress" aria-hidden>
        <motion.div className="scroll-progress-fill" style={{ scaleX: progress }} />
      </div>

      <section
        className="panel"
        style={{ opacity: heroO, pointerEvents: heroO > 0.15 ? 'auto' : 'none' }}
      >
        <PanelContent active={heroO > 0.12}>
          <div className="hero-panel">
            <motion.p
              className="eyebrow"
              initial={{ opacity: 0, letterSpacing: '0.45em' }}
              animate={{ opacity: 1, letterSpacing: '0.28em' }}
              transition={{ duration: 0.9, ease }}
            >
              {heroCopy.brand}
            </motion.p>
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
            <div className="hero-actions">
              <button
                type="button"
                className="btn primary"
                data-cursor="ENTER"
                onClick={() => scrollToProgress(0.22)}
              >
                Hizmetleri Keşfet →
              </button>
              <button
                type="button"
                className="btn ghost"
                data-cursor="VIEW"
                onClick={() => scrollToProgress(0.88)}
              >
                İletişim
              </button>
            </div>
            <ScrollHint visible={progress < 0.08} />
          </div>
        </PanelContent>
      </section>

      <section
        className="panel"
        style={{ opacity: Math.max(webO, 0.001), pointerEvents: webO > 0.15 ? 'auto' : 'none' }}
      >
        <PanelContent active={webO > 0.18}>
          <p className="scene-tag">SCENE 01 — WEB</p>
          <h2>{services.web.title}</h2>
          <PriceReveal value={services.web.price} label={services.web.priceLabel} active={webO > 0.4} />
          <p className="lead">{services.web.subtitle}</p>
          <p className="body">{services.web.description}</p>
          <p className="note">{services.web.note}</p>
        </PanelContent>
      </section>

      <section
        className="panel"
        style={{ opacity: Math.max(ecoO, 0.001), pointerEvents: ecoO > 0.15 ? 'auto' : 'none' }}
      >
        <PanelContent active={ecoO > 0.18}>
          <p className="scene-tag">SCENE 02 — E-COMMERCE</p>
          <h2>{services.ecommerce.title}</h2>
          <PriceReveal
            value={services.ecommerce.price}
            label={services.ecommerce.priceLabel}
            active={ecoO > 0.4}
          />
          <p className="lead">{services.ecommerce.subtitle}</p>
          <p className="body">{services.ecommerce.description}</p>
          <p className="note">{services.ecommerce.note}</p>
        </PanelContent>
      </section>

      <section
        className="panel"
        style={{ opacity: Math.max(mobO, 0.001), pointerEvents: mobO > 0.15 ? 'auto' : 'none' }}
      >
        <PanelContent active={mobO > 0.18}>
          <p className="scene-tag">SCENE 03 — MOBILE</p>
          <h2>{services.mobile.title}</h2>
          <PriceReveal
            value={services.mobile.price}
            label={services.mobile.priceLabel}
            active={mobO > 0.4}
          />
          <p className="lead">{services.mobile.subtitle}</p>
          <p className="body">{services.mobile.description}</p>
          <p className="platform">{services.mobile.platform}</p>
          <p className="note">{services.mobile.note}</p>
        </PanelContent>
      </section>

      <section
        className="panel cta-panel"
        style={{ opacity: Math.max(ctaO, 0.001), pointerEvents: ctaO > 0.15 ? 'auto' : 'none' }}
      >
        <PanelContent active={ctaO > 0.18}>
          <p className="scene-tag">SCENE 04 — CONTACT</p>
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
