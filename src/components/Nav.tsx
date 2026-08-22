import { siteConfig } from '../config/site';
import { navStops } from '../data/experience';
import { scrollToProgress } from '../utils/scrollTo';

export default function Nav({ scrolled }: { scrolled: boolean }) {
  const services = navStops.find((s) => s.id === 'web')?.progress ?? 0.14;
  const contact = navStops.find((s) => s.id === 'contact')?.progress ?? 0.9;
  const [brandMain, brandRest] = siteConfig.companyName.split(' ');

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <button
        type="button"
        className="nav-brand"
        data-cursor="VIEW"
        onClick={() => scrollToProgress(0)}
      >
        {brandMain}
        {brandRest ? <span>{brandRest}</span> : null}
      </button>
      <nav className="nav-links">
        <button type="button" data-cursor="VIEW" onClick={() => scrollToProgress(services)}>
          Hizmetler
        </button>
        <button
          type="button"
          className="nav-cta"
          data-cursor="VIEW"
          onClick={() => scrollToProgress(contact)}
        >
          İletişim
        </button>
      </nav>
    </header>
  );
}
