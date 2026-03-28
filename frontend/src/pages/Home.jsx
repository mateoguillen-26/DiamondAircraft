import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AnimatedSection from '../components/AnimatedSection';

// ─── Hero Section ──────────────────────────────────────────────────────────────
function Hero() {
  const { t } = useTranslation();

  const stats = [
    { value: '10+', label: t('hero.stat1') },
    { value: '50K+', label: t('hero.stat2') },
    { value: '30+', label: t('hero.stat3') },
    { value: '99.8%', label: t('hero.stat4') },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy-900">
      {/* Background layers */}
      <div className="absolute inset-0 bg-hero-pattern opacity-50" />
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-900/95 to-sky-dark/30" />

      {/* Decorative orbs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-sky-brand/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-navy-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Grid lines */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(30,136,229,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(30,136,229,0.04) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      <div className="container-wide relative z-10 pt-28 pb-20">
        <div className="max-w-4xl">
          {/* Eyebrow */}
          <AnimatedSection animation="animate-fade-up">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-sky-brand/15 border border-sky-brand/30 text-sky-brand text-xs font-bold tracking-[0.2em] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-brand animate-pulse" />
                {t('hero.tagline')}
              </div>
            </div>
          </AnimatedSection>

          {/* Heading */}
          <AnimatedSection animation="animate-fade-up" delay="animate-delay-100">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
              {t('hero.title')}
              <br />
              <span className="text-gradient">{t('hero.titleHighlight')}</span>
            </h1>
          </AnimatedSection>

          {/* Subtitle */}
          <AnimatedSection animation="animate-fade-up" delay="animate-delay-200">
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-2xl mb-10">
              {t('hero.subtitle')}
            </p>
          </AnimatedSection>

          {/* CTAs */}
          <AnimatedSection animation="animate-fade-up" delay="animate-delay-300">
            <div className="flex flex-wrap gap-4">
              <Link to="/inventory" className="btn-primary text-base px-8 py-4">
                {t('hero.cta')}
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link to="/contact" className="btn-secondary text-base px-8 py-4">
                {t('hero.ctaSecondary')}
              </Link>
            </div>
          </AnimatedSection>

          {/* Stats */}
          <AnimatedSection animation="animate-fade-up" delay="animate-delay-400">
            <div className="mt-16 pt-10 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="text-center sm:text-left">
                  <p className="text-3xl font-black text-white mb-1">{s.value}</p>
                  <p className="text-sm text-gray-400">{s.label}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-sky-brand animate-pulse" />
        </div>
      </div>
    </section>
  );
}

// ─── Trust Bar ─────────────────────────────────────────────────────────────────
function TrustBar() {
  const certs = ['FAA 8130-3', 'EASA Form 1', 'ASA-100', 'FAA AC 00-56'];
  return (
    <section className="bg-gray-950 border-y border-gray-800 py-5">
      <div className="container-wide">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {certs.map(c => (
            <div key={c} className="flex items-center gap-2 text-gray-400 text-sm">
              <svg className="w-4 h-4 text-sky-brand flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="font-medium">{c}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Services Preview ──────────────────────────────────────────────────────────
function ServicesPreview() {
  const { t } = useTranslation();

  const services = [
    { key: 'aog', icon: '⚡', gradient: 'from-red-500 to-orange-500' },
    { key: 'engines', icon: '⚙️', gradient: 'from-sky-brand to-sky-dark' },
    { key: 'inventory', icon: '📦', gradient: 'from-emerald-500 to-teal-600' },
    { key: 'quality', icon: '✅', gradient: 'from-purple-500 to-violet-600' },
    { key: 'logistics', icon: '🌐', gradient: 'from-amber-500 to-orange-600' },
    { key: 'consulting', icon: '💡', gradient: 'from-navy-400 to-navy-700' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container-wide">
        <AnimatedSection className="text-center mb-16">
          <span className="section-badge mb-4">{t('services.badge')}</span>
          <h2 className="text-4xl sm:text-5xl font-black text-navy-900 mb-4">
            {t('services.title')}
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <AnimatedSection key={svc.key} animation="animate-fade-up" delay={`animate-delay-${(i % 3) * 100}`}>
              <div className="group card-glass p-8 h-full hover:-translate-y-1 cursor-default">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${svc.gradient} flex items-center justify-center text-xl mb-5 shadow-md group-hover:scale-110 transition-transform duration-200`}>
                  {svc.icon}
                </div>
                <h3 className="text-navy-900 font-bold text-lg mb-3">
                  {t(`services.${svc.key}.title`)}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {t(`services.${svc.key}.desc`)}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection className="text-center mt-12">
          <Link to="/services" className="btn-outline">
            {t('common.learnMore')}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── Platform Expertise ────────────────────────────────────────────────────────
function PlatformSection() {
  const { t } = useTranslation();

  const platforms = [
    {
      key: 'b737',
      label: t('platforms.b737'),
      models: ['737-300', '737-400', '737-500', '737-600', '737-700', '737-800', '737-900'],
      engine: 'CFM56-3 / CFM56-7B',
    },
    {
      key: 'a320',
      label: t('platforms.a320'),
      models: ['A318', 'A319', 'A320', 'A321', 'A320neo', 'A321neo'],
      engine: 'CFM56-5B / V2500',
    },
    {
      key: 'cfm56',
      label: t('platforms.cfm56'),
      models: ['CFM56-3', 'CFM56-5B', 'CFM56-7B'],
      engine: 'Engine Program',
    },
    {
      key: 'v2500',
      label: t('platforms.v2500'),
      models: ['V2500-A1', 'V2500-A5', 'V2500-D5'],
      engine: 'Engine Program',
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="container-wide">
        <AnimatedSection className="text-center mb-16">
          <span className="section-badge mb-4">{t('platforms.badge')}</span>
          <h2 className="text-4xl sm:text-5xl font-black text-navy-900 mb-4">
            {t('platforms.title')}
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            {t('platforms.subtitle')}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {platforms.map((p, i) => (
            <AnimatedSection key={p.key} animation="animate-fade-up" delay={`animate-delay-${i * 100}`}>
              <div className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-sky-brand/30 hover:shadow-md transition-all duration-300 h-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-navy-900 text-base">{p.label}</h3>
                </div>
                <p className="text-xs text-sky-brand font-semibold mb-3 uppercase tracking-wider">{p.engine}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.models.map(m => (
                    <span key={m} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-md font-mono">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Certifications Strip ──────────────────────────────────────────────────────
function CertificationsSection() {
  const { t } = useTranslation();

  const certs = [
    { key: 'asa',  icon: '🏛️' },
    { key: 'faa',  icon: '📋' },
    { key: 'easa', icon: '🇪🇺' },
    { key: '8130', icon: '🔖' },
  ];

  return (
    <section className="py-24 bg-navy-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-hero-pattern opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-sky-brand/50" />

      <div className="container-wide relative z-10">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-sky-brand/20 text-sky-brand text-xs font-bold tracking-widest rounded-full uppercase mb-4">
            {t('certifications.badge')}
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            {t('certifications.title')}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t('certifications.subtitle')}
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certs.map((c, i) => (
            <AnimatedSection key={c.key} animation="animate-fade-up" delay={`animate-delay-${i * 100}`}>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:border-sky-brand/30 transition-all duration-300 h-full">
                <div className="text-3xl mb-4">{c.icon}</div>
                <h3 className="text-white font-bold mb-2">{t(`certifications.${c.key}.title`)}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{t(`certifications.${c.key}.desc`)}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CTA Banner ────────────────────────────────────────────────────────────────
function CTABanner() {
  const { t } = useTranslation();

  return (
    <section className="py-20 bg-white">
      <div className="container-wide">
        <AnimatedSection>
          <div className="relative bg-gradient-to-r from-navy-900 to-sky-dark rounded-3xl overflow-hidden p-12 lg:p-20 text-center">
            <div className="absolute inset-0 bg-hero-pattern opacity-30" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-sky-brand/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-navy-400/10 rounded-full blur-3xl" />

            <div className="relative z-10">
              <div className="flex items-center justify-center gap-2 mb-6">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-400 text-sm font-semibold">{t('contact.info.aog')}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
                {t('contact.title')}
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-xl mx-auto">
                {t('contact.subtitle')}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link to="/contact" className="btn-primary text-base px-8 py-4">
                  {t('nav.requestQuote')}
                </Link>
                <a href="mailto:info@diamondaircraft.us" className="btn-secondary text-base px-8 py-4">
                  {t('contact.info.email')}
                </a>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesPreview />
      <PlatformSection />
      <CertificationsSection />
      <CTABanner />
    </>
  );
}
