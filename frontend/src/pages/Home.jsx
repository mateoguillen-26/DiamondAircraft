import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useState, useEffect, useCallback } from 'react';
import AnimatedSection from '../components/AnimatedSection';

// ─── Hero Carousel ─────────────────────────────────────────────────────────────
const SLIDES = [
  {
    taglineKey: 'hero.tagline',
    titleKey:   'hero.title',
    highlightKey: 'hero.titleHighlight',
    subtitleKey: 'hero.subtitle',
  },
  {
    taglineEn: 'POWERING YOUR OPERATIONS',
    taglineEs: 'IMPULSANDO TUS OPERACIONES',
    titleEn:   'Providing Parts That',
    titleEs:   'Partes que Mantienen',
    highlightEn: 'Keep You Flying.',
    highlightEs: 'tu Flota en el Aire.',
    subtitleEn: 'Critical parts and specialized AOG solutions, delivered with urgency and precision to keep your fleet operational — 24 hours a day, 365 days a year.',
    subtitleEs: 'Piezas críticas y soluciones AOG especializadas, entregadas con urgencia y precisión para mantener tu flota operativa — 24 horas al día, 365 días al año.',
  },
];

function Hero() {
  const { t, i18n } = useTranslation();
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const lang = i18n.language.startsWith('es') ? 'es' : 'en';

  const goTo = useCallback((idx) => {
    if (idx === active || animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActive(idx);
      setAnimating(false);
    }, 400);
  }, [active, animating]);

  // Auto-advance every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setAnimating(true);
      setTimeout(() => {
        setActive(a => (a + 1) % SLIDES.length);
        setAnimating(false);
      }, 400);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[active];
  const tagline   = active === 0 ? t('hero.tagline')       : (lang === 'es' ? slide.taglineEs   : slide.taglineEn);
  const title     = active === 0 ? t('hero.title')         : (lang === 'es' ? slide.titleEs     : slide.titleEn);
  const highlight = active === 0 ? t('hero.titleHighlight'): (lang === 'es' ? slide.highlightEs : slide.highlightEn);
  const subtitle  = active === 0 ? t('hero.subtitle')      : (lang === 'es' ? slide.subtitleEs  : slide.subtitleEn);

  const stats = [
    { value: '10+',   label: t('hero.stat1') },
    { value: '50K+',  label: t('hero.stat2') },
    { value: '30+',   label: t('hero.stat3') },
    { value: '99.8%', label: t('hero.stat4') },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-navy-900">
      {/* ── Real background image ── */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000"
        style={{ backgroundImage: "url('/images/hero-engine.png')" }}
      />
      {/* Dark overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/80 to-navy-900/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent" />

      {/* Subtle grid */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(30,136,229,0.04) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(30,136,229,0.04) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />

      {/* ── Content ── */}
      <div className="container-wide relative z-10 pt-32 pb-20">
        <div className="max-w-3xl">

          {/* Eyebrow badge */}
          <div className={`transition-all duration-400 ${animating ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-sky-brand/15 border border-sky-brand/30 text-sky-brand text-xs font-bold tracking-[0.2em] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-brand animate-pulse" />
                {tagline}
              </div>
            </div>
          </div>

          {/* Heading */}
          <div className={`transition-all duration-400 ${animating ? 'opacity-0 translate-y-3' : 'opacity-100 translate-y-0'}`}>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
              {title}
              <br />
              <span className="text-gradient">{highlight}</span>
            </h1>
          </div>

          {/* Subtitle */}
          <div className={`transition-all duration-400 delay-75 ${animating ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}>
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-2xl mb-10">
              {subtitle}
            </p>
          </div>

          {/* CTAs */}
          <div className={`transition-all duration-400 delay-100 ${animating ? 'opacity-0' : 'opacity-100'}`}>
            <div className="flex flex-wrap gap-4">
              <Link to="/inventory" className="btn-primary text-base px-8 py-4 group">
                {t('hero.cta')}
                <svg className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link to="/contact" className="btn-secondary text-base px-8 py-4">
                {t('hero.ctaSecondary')}
              </Link>
            </div>
          </div>

          {/* Slide dots */}
          <div className="flex items-center gap-2 mt-10">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Slide ${i + 1}`}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === active ? 'w-8 bg-sky-brand' : 'w-3 bg-white/30 hover:bg-white/50'
                }`}
              />
            ))}
          </div>

          {/* Stats */}
          <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="group cursor-default">
                <p className="text-3xl font-black text-white mb-1 group-hover:text-sky-brand transition-colors duration-200">
                  {s.value}
                </p>
                <p className="text-sm text-gray-400">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-sky-brand animate-pulse" />
      </div>
    </section>
  );
}

// ─── Trust Bar ─────────────────────────────────────────────────────────────────
function TrustBar() {
  const certs = ['FAA 8130-3', 'EASA Form 1', 'ASA-100', 'FAA AC 00-56'];
  return (
    <section className="bg-gray-950 border-y border-gray-800 py-4">
      <div className="container-wide">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          {certs.map(c => (
            <div key={c} className="flex items-center gap-2 text-gray-400 text-sm group hover:text-gray-200 transition-colors duration-200 cursor-default">
              <svg className="w-4 h-4 text-sky-brand flex-shrink-0 group-hover:scale-110 transition-transform duration-200" fill="currentColor" viewBox="0 0 20 20">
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
    { key: 'aog',       gradient: 'from-red-500 to-orange-500',     icon: '⚡' },
    { key: 'engines',   gradient: 'from-sky-brand to-sky-dark',     icon: '⚙️' },
    { key: 'inventory', gradient: 'from-emerald-500 to-teal-600',   icon: '📦' },
    { key: 'quality',   gradient: 'from-purple-500 to-violet-600',  icon: '✅' },
    { key: 'logistics', gradient: 'from-amber-500 to-orange-600',   icon: '🌐' },
    { key: 'consulting',gradient: 'from-navy-400 to-navy-700',      icon: '💡' },
  ];

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Avion desde atras — muy transparente como textura de fondo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.26]"
        style={{ backgroundImage: "url('/images/plane-undercarriage.png')" }}
      />
      <div className="container-wide relative z-10">
        <AnimatedSection className="text-center mb-16">
          <span className="section-badge mb-4">{t('services.badge')}</span>
          <h2 className="text-4xl sm:text-5xl font-black text-navy-900 mb-4">{t('services.title')}</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">{t('services.subtitle')}</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <AnimatedSection key={svc.key} animation="animate-fade-up" delay={`animate-delay-${(i % 3) * 100}`}>
              {/* ── hover: lift + glow ring ── */}
              <div className="group card-glass p-8 h-full cursor-default
                              hover:-translate-y-2 hover:shadow-xl hover:shadow-sky-brand/10
                              hover:border-sky-brand/30 transition-all duration-300">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${svc.gradient}
                                 flex items-center justify-center text-xl mb-5 shadow-md
                                 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}>
                  {svc.icon}
                </div>
                <h3 className="text-navy-900 font-bold text-lg mb-3 group-hover:text-sky-brand transition-colors duration-200">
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
          <Link to="/services" className="btn-outline group">
            {t('common.learnMore')}
            <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── AOG Banner ────────────────────────────────────────────────────────────────
function AOGBanner() {
  const { t } = useTranslation();
  return (
    <section className="relative overflow-hidden">
      <img
        src="/images/aog-banner.png"
        alt="AOG Aircraft on Ground Support"
        className="w-full h-40 sm:h-52 object-cover object-center"
      />
      <div className="absolute inset-0 bg-navy-900/50 flex items-center">
        <div className="container-wide flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="flex items-center gap-2 text-red-400 font-black text-sm uppercase tracking-widest mb-1">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
              Aircraft on Ground — Immediate Response
            </span>
            <p className="text-white text-2xl sm:text-3xl font-black">{t('contact.info.aog')}</p>
          </div>
          <a
            href="tel:+13052043409"
            className="flex-shrink-0 flex items-center gap-3 bg-red-600 hover:bg-red-500
                       text-white font-bold px-6 py-3 rounded-xl transition-all duration-200
                       hover:shadow-lg hover:shadow-red-600/30 hover:-translate-y-0.5 group"
          >
            <svg className="w-5 h-5 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            +1.305.204.3409 Ext. 1022
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── Platform Expertise ────────────────────────────────────────────────────────
function PlatformSection() {
  const { t } = useTranslation();

  const platforms = [
    { key: 'b737',  label: t('platforms.b737'),  models: ['737-300','737-400','737-500','737-700','737-800','737-900'], engine: 'CFM56-3 / CFM56-7B' },
    { key: 'a320',  label: t('platforms.a320'),  models: ['A318','A319','A320','A321','A320neo','A321neo'],            engine: 'CFM56-5B / V2500'   },
    { key: 'cfm56', label: t('platforms.cfm56'), models: ['CFM56-3','CFM56-5B','CFM56-7B'],                          engine: 'Engine Program'      },
    { key: 'v2500', label: t('platforms.v2500'), models: ['V2500-A1','V2500-A5','V2500-D5'],                         engine: 'Engine Program'      },
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-navy-900">
      {/* Sin imagen de fondo — navy sólido para mejor contraste de las tarjetas */}

      <div className="container-wide relative z-10">
        <AnimatedSection className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-sky-brand/20 text-sky-brand text-xs font-bold tracking-widest rounded-full uppercase mb-4">
            {t('platforms.badge')}
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">{t('platforms.title')}</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">{t('platforms.subtitle')}</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {platforms.map((p, i) => (
            <AnimatedSection key={p.key} animation="animate-fade-up" delay={`animate-delay-${i * 100}`}>
              <div className="group bg-white/5 border border-white/10 rounded-2xl p-6
                              hover:bg-white/10 hover:border-sky-brand/50 hover:-translate-y-1
                              hover:shadow-xl hover:shadow-sky-brand/10 transition-all duration-300 h-full">
                <h3 className="font-bold text-white text-base mb-1 group-hover:text-sky-brand transition-colors duration-200">
                  {p.label}
                </h3>
                <p className="text-xs text-sky-brand font-semibold mb-3 uppercase tracking-wider">{p.engine}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.models.map(m => (
                    <span key={m} className="px-2 py-0.5 bg-white/10 text-gray-300 text-xs rounded-md font-mono
                                             group-hover:bg-sky-brand/10 group-hover:text-sky-brand transition-colors duration-200">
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

// ─── Certifications ────────────────────────────────────────────────────────────
function CertificationsSection() {
  const { t } = useTranslation();
  const [certOpen, setCertOpen] = useState(false);

  const certs = [
    { key: 'asa',  icon: '🏛️' },
    { key: 'faa',  icon: '📋' },
    { key: 'easa', icon: '🇪🇺' },
    { key: '8130', icon: '🔖' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container-wide">
        <AnimatedSection className="text-center mb-16">
          <span className="section-badge mb-4">{t('certifications.badge')}</span>
          <h2 className="text-4xl sm:text-5xl font-black text-navy-900 mb-4">{t('certifications.title')}</h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">{t('certifications.subtitle')}</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Cert cards */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {certs.map((c, i) => (
              <AnimatedSection key={c.key} animation="animate-fade-up" delay={`animate-delay-${i * 100}`}>
                <div className="group bg-gray-50 border border-gray-100 rounded-2xl p-6
                                hover:bg-navy-900 hover:border-navy-900 hover:-translate-y-1
                                hover:shadow-xl hover:shadow-navy-900/20 transition-all duration-300 cursor-default">
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-200 inline-block">
                    {c.icon}
                  </div>
                  <h3 className="font-bold text-navy-900 mb-2 group-hover:text-sky-brand transition-colors duration-200">
                    {t(`certifications.${c.key}.title`)}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-300 transition-colors duration-200">
                    {t(`certifications.${c.key}.desc`)}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* ASA Certificate preview */}
          <AnimatedSection className="lg:col-span-2" animation="animate-slide-left">
            <div className="group relative cursor-pointer" onClick={() => setCertOpen(true)}>
              <div className="relative rounded-2xl overflow-hidden border-2 border-gray-100
                              hover:border-sky-brand/50 hover:shadow-2xl hover:shadow-sky-brand/10
                              transition-all duration-300">
                <img
                  src="/images/asa-certificate.png"
                  alt="ASA-100 Certificate — Diamond Aircraft Logistics Inc."
                  className="w-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent
                                opacity-0 group-hover:opacity-100 transition-opacity duration-300
                                flex items-end justify-center pb-6">
                  <span className="text-white text-sm font-semibold bg-sky-brand px-4 py-2 rounded-lg">
                    View Certificate
                  </span>
                </div>
              </div>
              <p className="text-center text-xs text-gray-400 mt-3">
                ASA-100 · Certificate #91720924-1 · Valid until Oct 2027
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Lightbox */}
      {certOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setCertOpen(false)}
        >
          <div className="relative max-w-lg w-full" onClick={e => e.stopPropagation()}>
            <img src="/images/asa-certificate.png" alt="ASA Certificate" className="w-full rounded-2xl shadow-2xl" />
            <button
              onClick={() => setCertOpen(false)}
              className="absolute -top-4 -right-4 w-9 h-9 rounded-full bg-white text-navy-900
                         flex items-center justify-center font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

// ─── Global Reach ──────────────────────────────────────────────────────────────
function GlobalReach() {
  const { t } = useTranslation();
  return (
    <section className="py-20 bg-gray-50">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection animation="animate-slide-right">
            <span className="section-badge mb-4">{t('services.logistics.title')}</span>
            <h2 className="text-4xl font-black text-navy-900 mt-4 mb-4">{t('services.logistics.title')}</h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">{t('services.logistics.desc')}</p>
            <div className="flex items-center gap-3 text-sm text-gray-500">
              <svg className="w-5 h-5 text-sky-brand flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              11003 NW 33rd St., Doral, Florida 33172, United States
            </div>
          </AnimatedSection>

          <AnimatedSection animation="animate-slide-left">
            <div className="relative bg-navy-900 rounded-3xl p-8 overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <img src="/images/worldmap.png" alt="" className="w-full h-full object-contain" />
              </div>
              <div className="relative z-10 grid grid-cols-2 gap-4">
                {[
                  { val: '30+',   label: t('about.countries') },
                  { val: '50K+',  label: t('about.partsTraded') },
                  { val: '24/7',  label: t('contact.info.aog') },
                  { val: '2013',  label: 'Founded' },
                ].map(s => (
                  <div key={s.label} className="group bg-white/5 rounded-xl p-4 hover:bg-sky-brand/20 transition-colors duration-200 cursor-default">
                    <p className="text-2xl font-black text-white mb-1 group-hover:text-sky-brand transition-colors duration-200">{s.val}</p>
                    <p className="text-xs text-gray-400">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ─── Final CTA ─────────────────────────────────────────────────────────────────
function CTABanner() {
  const { t } = useTranslation();
  return (
    <section className="relative py-20 overflow-hidden">
      <img
        src="/images/plane-runway.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 to-navy-900/80" />
      <div className="container-wide relative z-10 text-center">
        <AnimatedSection>
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-green-400 text-sm font-semibold">{t('contact.info.aog')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">{t('contact.title')}</h2>
          <p className="text-gray-300 text-lg mb-8 max-w-xl mx-auto">{t('contact.subtitle')}</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/contact"
              className="btn-primary text-base px-8 py-4 group hover:shadow-xl hover:shadow-sky-brand/30 hover:-translate-y-0.5 transition-all duration-200">
              {t('nav.requestQuote')}
            </Link>
            <a href="mailto:Sales@diamondaircraft.us"
              className="btn-secondary text-base px-8 py-4 group hover:-translate-y-0.5 transition-all duration-200">
              Sales@diamondaircraft.us
            </a>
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
      <AOGBanner />
      <PlatformSection />
      <CertificationsSection />
      <GlobalReach />
      <CTABanner />
    </>
  );
}
