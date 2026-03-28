import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const NAV_LINKS = [
  { key: 'home',      to: '/' },
  { key: 'services',  to: '/services' },
  { key: 'inventory', to: '/inventory' },
  { key: 'about',     to: '/about' },
  { key: 'contact',   to: '/contact' },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled,   setScrolled]   = useState(false);
  const [menuOpen,   setMenuOpen]   = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language.startsWith('es') ? 'en' : 'es');
  };

  const navBase = scrolled || !isHome
    ? 'bg-navy-900/98 backdrop-blur-md shadow-lg'
    : 'bg-transparent';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBase}`}>
      <div className="container-wide">
        <nav className="flex items-center justify-between h-18 py-4">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-3 group" aria-label="Diamond Aircraft Parts Home">
            {/* SVG plane icon placeholder */}
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-sky-brand shadow-md group-hover:bg-sky-light transition-colors duration-200">
              <svg viewBox="0 0 24 24" fill="white" className="w-6 h-6">
                <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>
              </svg>
            </div>
            <div>
              <p className="text-white font-bold text-base leading-tight tracking-tight">Diamond Aircraft</p>
              <p className="text-sky-brand text-xs font-medium tracking-widest uppercase">Parts</p>
            </div>
          </Link>

          {/* ── Desktop Nav ── */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map(({ key, to }) => (
              <li key={key}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                      isActive
                        ? 'text-sky-brand bg-sky-brand/10'
                        : 'text-gray-200 hover:text-white hover:bg-white/10'
                    }`
                  }
                >
                  {t(`nav.${key}`)}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* ── Right controls ── */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language toggle */}
            <button
              onClick={toggleLang}
              aria-label="Toggle language"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 text-xs font-semibold tracking-wider transition-colors duration-150"
            >
              <span className="text-base">{i18n.language.startsWith('es') ? '🇺🇸' : '🇪🇸'}</span>
              {i18n.language.startsWith('es') ? 'EN' : 'ES'}
            </button>

            <Link to="/contact" className="btn-primary text-sm py-2.5 px-5">
              {t('nav.requestQuote')}
            </Link>
          </div>

          {/* ── Mobile hamburger ── */}
          <div className="flex lg:hidden items-center gap-3">
            <button onClick={toggleLang} className="text-gray-300 hover:text-white text-sm font-semibold" aria-label="Toggle language">
              {i18n.language.startsWith('es') ? '🇺🇸 EN' : '🇪🇸 ES'}
            </button>
            <button
              onClick={() => setMenuOpen(m => !m)}
              className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* ── Mobile menu ── */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden bg-navy-900/98 backdrop-blur-md border-t border-white/10 ${menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="container-wide py-4 pb-6">
          <ul className="flex flex-col gap-1 mb-4">
            {NAV_LINKS.map(({ key, to }) => (
              <li key={key}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isActive ? 'text-sky-brand bg-sky-brand/10' : 'text-gray-200 hover:text-white hover:bg-white/10'
                    }`
                  }
                >
                  {t(`nav.${key}`)}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/contact" className="btn-primary w-full justify-center text-sm">
            {t('nav.requestQuote')}
          </Link>
        </div>
      </div>
    </header>
  );
}
