import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const SERVICES_LINKS = [
  { labelKey: 'services.aog.title',      to: '/services#aog' },
  { labelKey: 'services.engines.title',  to: '/services#engines' },
  { labelKey: 'services.inventory.title', to: '/services#parts' },
  { labelKey: 'services.quality.title',  to: '/services#quality' },
  { labelKey: 'services.logistics.title', to: '/services#logistics' },
];

const QUICK_LINKS = [
  { key: 'nav.home',      to: '/' },
  { key: 'nav.about',     to: '/about' },
  { key: 'nav.inventory', to: '/inventory' },
  { key: 'nav.contact',   to: '/contact' },
];

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-navy-900 text-gray-300">
      {/* Top bar */}
      <div className="border-b border-white/10">
        <div className="container-wide py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-sky-brand">
                <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                  <path d="M21 16v-2l-8-5V3.5A1.5 1.5 0 0 0 11.5 2 1.5 1.5 0 0 0 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z"/>
                </svg>
              </div>
              <div>
                <p className="text-white font-bold text-sm leading-tight">Diamond Aircraft</p>
                <p className="text-sky-brand text-xs tracking-widest uppercase">Parts</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 mb-4">
              {t('footer.tagline')}
            </p>
            <div className="flex items-center gap-2 text-xs text-sky-brand font-semibold">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              {t('footer.asa')}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map(({ key, to }) => (
                <li key={key}>
                  <Link to={to} className="text-sm text-gray-400 hover:text-sky-brand transition-colors duration-150 flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-sky-brand opacity-0 group-hover:opacity-100 transition-opacity" />
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-4">{t('footer.services')}</h3>
            <ul className="space-y-2.5">
              {SERVICES_LINKS.map(({ labelKey, to }) => (
                <li key={labelKey}>
                  <Link to={to} className="text-sm text-gray-400 hover:text-sky-brand transition-colors duration-150 flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-sky-brand opacity-0 group-hover:opacity-100 transition-opacity" />
                    {t(labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-sm font-bold uppercase tracking-wider mb-4">{t('contact.info.title')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-gray-400">
                <svg className="w-4 h-4 text-sky-brand mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:info@diamondaircraft.us" className="hover:text-sky-brand transition-colors">{t('contact.info.email')}</a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-gray-400">
                <svg className="w-4 h-4 text-sky-brand mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {t('contact.info.phone')}
              </li>
              <li className="flex items-start gap-2.5 text-sm text-gray-400">
                <svg className="w-4 h-4 text-sky-brand mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {t('contact.info.hours')}
              </li>
              <li className="flex items-start gap-2 mt-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/15 text-green-400 text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  {t('contact.info.aog')}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="container-wide py-5">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Diamond Aircraft Parts. {t('footer.rights')}</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-gray-300 transition-colors">{t('footer.privacy')}</Link>
            <Link to="/terms"   className="hover:text-gray-300 transition-colors">{t('footer.terms')}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
