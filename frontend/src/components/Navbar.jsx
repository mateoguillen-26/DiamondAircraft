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

// ── Top contact bar ────────────────────────────────────────────────────────────
function TopBar() {
  return (
    <div className="hidden lg:block bg-navy-900 border-b border-white/10">
      <div className="container-wide">
        <div className="flex items-center justify-end gap-6 h-9 text-xs">
          {/* Phones */}
          <a
            href="tel:+13054568400"
            className="flex items-center gap-1.5 text-gray-400 hover:text-sky-brand transition-colors duration-150 group"
          >
            <svg className="w-3.5 h-3.5 text-sky-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            +1 305 456 8400
          </a>
          <a
            href="tel:+13052043409"
            className="flex items-center gap-1.5 text-gray-400 hover:text-sky-brand transition-colors duration-150"
          >
            <span className="text-sky-brand font-bold">+1.305.204.3409</span>
            <span className="text-gray-500">Ext. 1022</span>
          </a>

          <div className="w-px h-4 bg-white/10" />

          {/* Emails */}
          <a href="mailto:Sales@diamondaircraft.us"
            className="flex items-center gap-1.5 text-gray-400 hover:text-sky-brand transition-colors duration-150">
            <svg className="w-3.5 h-3.5 text-sky-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Sales@diamondaircraft.us
          </a>
          <a href="mailto:Aog@diamondaircraft.us"
            className="flex items-center gap-1.5 text-red-400 hover:text-red-300 transition-colors duration-150 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
            AOG@diamondaircraft.us
          </a>
        </div>
      </div>
    </div>
  );
}

// ── Main Navbar ────────────────────────────────────────────────────────────────
export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const toggleLang = () =>
    i18n.changeLanguage(i18n.language.startsWith('es') ? 'en' : 'es');

  const navBg = scrolled || !isHome
    ? 'bg-navy-900/98 backdrop-blur-md shadow-lg'
    : 'bg-transparent';

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top contact bar */}
      <TopBar />

      {/* Main nav */}
      <div className={`transition-all duration-300 ${navBg}`}>
        <div className="container-wide">
          <nav className="flex items-center justify-between h-16 py-3">

            {/* ── Logo ── */}
            <Link to="/" className="flex-shrink-0 group" aria-label="Diamond Aircraft Parts Home">
              <img
                src="/images/logo.png"
                alt="Diamond Aircraft Parts"
                className="h-10 w-auto object-contain brightness-0 invert
                           group-hover:brightness-100 group-hover:invert-0
                           transition-all duration-300"
              />
            </Link>

            {/* ── Desktop links ── */}
            <ul className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map(({ key, to }) => (
                <li key={key}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) =>
                      `relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                       after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2
                       after:h-0.5 after:bg-sky-brand after:transition-all after:duration-300
                       ${isActive
                        ? 'text-sky-brand after:w-4/5'
                        : 'text-gray-200 hover:text-white hover:bg-white/10 after:w-0 hover:after:w-4/5'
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
              <button
                onClick={toggleLang}
                aria-label="Toggle language"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-gray-300
                           hover:text-white hover:bg-white/10 text-xs font-semibold tracking-wider
                           transition-colors duration-150"
              >
                <span className="text-base">{i18n.language.startsWith('es') ? '🇺🇸' : '🇪🇸'}</span>
                {i18n.language.startsWith('es') ? 'EN' : 'ES'}
              </button>
              <Link to="/contact" className="btn-primary text-sm py-2.5 px-5">
                {t('nav.requestQuote')}
              </Link>
            </div>

            {/* ── Mobile burger ── */}
            <div className="flex lg:hidden items-center gap-3">
              <button
                onClick={toggleLang}
                className="text-gray-300 hover:text-white text-sm font-semibold"
                aria-label="Toggle language"
              >
                {i18n.language.startsWith('es') ? '🇺🇸 EN' : '🇪🇸 ES'}
              </button>
              <button
                onClick={() => setMenuOpen(m => !m)}
                className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                {menuOpen
                  ? <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                  : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                }
              </button>
            </div>
          </nav>
        </div>

        {/* ── Mobile menu ── */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 border-t border-white/10
                         ${menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="container-wide py-4 pb-6 bg-navy-900/98 backdrop-blur-md">
            <ul className="flex flex-col gap-1 mb-4">
              {NAV_LINKS.map(({ key, to }) => (
                <li key={key}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-lg text-sm font-medium transition-colors
                       ${isActive ? 'text-sky-brand bg-sky-brand/10' : 'text-gray-200 hover:text-white hover:bg-white/10'}`
                    }
                  >
                    {t(`nav.${key}`)}
                  </NavLink>
                </li>
              ))}
            </ul>
            {/* Mobile contact info */}
            <div className="border-t border-white/10 pt-4 mb-4 space-y-2">
              <a href="tel:+13054568400" className="flex items-center gap-2 text-xs text-gray-400 px-4">
                <svg className="w-3.5 h-3.5 text-sky-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                +1 305 456 8400
              </a>
              <a href="mailto:Sales@diamondaircraft.us" className="flex items-center gap-2 text-xs text-gray-400 px-4">
                <svg className="w-3.5 h-3.5 text-sky-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                Sales@diamondaircraft.us
              </a>
            </div>
            <Link to="/contact" className="btn-primary w-full justify-center text-sm">
              {t('nav.requestQuote')}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
