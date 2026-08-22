import { siteConfig } from '../config/site';
import { scrollToProgress } from '../utils/scrollTo';

export default function Nav({ scrolled }: { scrolled: boolean }) {
  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <button
        type="button"
        className="nav-brand"
        data-cursor="VIEW"
        onClick={() => scrollToProgress(0)}
      >
        {siteConfig.companyName}
      </button>
      <nav className="nav-links">
        <button type="button" data-cursor="VIEW" onClick={() => scrollToProgress(0.22)}>
          SERVICES
        </button>
        <button type="button" data-cursor="VIEW" onClick={() => scrollToProgress(0.88)}>
          CONTACT
        </button>
      </nav>
    </header>
  );
}
