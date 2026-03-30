import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AnimatedSection from '../components/AnimatedSection';

const STATS = [
  { valueKey: '10+', labelKey: 'about.experience' },
  { valueKey: '50K+', labelKey: 'about.partsTraded' },
  { valueKey: '30+', labelKey: 'about.countries' },
];

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-navy-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 to-sky-dark/20" />
        <div className="container-wide relative z-10 text-center">
          <AnimatedSection>
            <span className="section-badge mb-4 border border-sky-brand/30">{t('about.badge')}</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-6">
              {t('about.title')}
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Main content */}
      <section className="py-24 bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            {/* Text */}
            <AnimatedSection animation="animate-slide-right">
              <p className="text-gray-600 text-lg leading-relaxed mb-6">{t('about.body1')}</p>
              <p className="text-gray-600 text-lg leading-relaxed">{t('about.body2')}</p>
            </AnimatedSection>

            {/* Stats */}
            <AnimatedSection animation="animate-slide-left">
              <div className="grid grid-cols-3 gap-4">
                {STATS.map((s) => (
                  <div key={s.labelKey} className="bg-gray-50 border border-gray-100 rounded-2xl p-6 text-center hover:border-sky-brand/30 hover:shadow-md transition-all duration-300">
                    <p className="text-3xl font-black text-navy-900 mb-1">{s.valueKey}</p>
                    <p className="text-sm text-gray-500">{t(s.labelKey)}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatedSection animation="animate-fade-up">
              <div className="bg-navy-900 rounded-2xl p-8 h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-sky-brand/10 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-sky-brand/20 flex items-center justify-center mb-4">
                    <svg className="w-5 h-5 text-sky-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-sky-brand font-bold uppercase tracking-wider text-sm mb-3">{t('about.mission')}</h3>
                  <p className="text-gray-300 leading-relaxed">{t('about.missionText')}</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="animate-fade-up" delay="animate-delay-100">
              <div className="bg-sky-brand rounded-2xl p-8 h-full relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center mb-4">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <h3 className="text-white font-bold uppercase tracking-wider text-sm mb-3">{t('about.vision')}</h3>
                  <p className="text-white/90 leading-relaxed">{t('about.visionText')}</p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-gray-50">
        <div className="container-wide">
          <AnimatedSection className="text-center mb-12">
            <span className="section-badge mb-4">{t('certifications.badge')}</span>
            <h2 className="text-3xl sm:text-4xl font-black text-navy-900 mt-4 mb-4">
              {t('certifications.title')}
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {['asa', 'faa', 'easa', '8130'].map((c, i) => (
              <AnimatedSection key={c} animation="animate-fade-up" delay={`animate-delay-${i * 100}`}>
                <div className="bg-white border border-gray-100 rounded-xl p-6 text-center hover:border-sky-brand/30 hover:shadow-md transition-all duration-300">
                  <p className="text-sm font-bold text-navy-900 mb-1">{t(`certifications.${c}.title`)}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{t(`certifications.${c}.desc`)}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="container-wide text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-black text-navy-900 mb-4">{t('contact.title')}</h2>
            <p className="text-gray-500 mb-8 max-w-xl mx-auto">{t('contact.subtitle')}</p>
            <Link to="/contact" className="btn-primary text-base px-8 py-4">{t('nav.requestQuote')}</Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
