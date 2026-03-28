import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AnimatedSection from '../components/AnimatedSection';

const SERVICE_ITEMS = [
  {
    key: 'aog',
    id: 'aog',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    color: 'red',
    gradient: 'from-red-500 to-orange-500',
    bg: 'bg-red-50',
    border: 'border-red-100',
    text: 'text-red-500',
  },
  {
    key: 'engines',
    id: 'engines',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: 'blue',
    gradient: 'from-sky-brand to-sky-dark',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    text: 'text-sky-brand',
  },
  {
    key: 'inventory',
    id: 'parts',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    ),
    color: 'green',
    gradient: 'from-emerald-500 to-teal-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    text: 'text-emerald-600',
  },
  {
    key: 'quality',
    id: 'quality',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    color: 'purple',
    gradient: 'from-purple-500 to-violet-600',
    bg: 'bg-purple-50',
    border: 'border-purple-100',
    text: 'text-purple-600',
  },
  {
    key: 'logistics',
    id: 'logistics',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'amber',
    gradient: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    text: 'text-amber-600',
  },
  {
    key: 'consulting',
    id: 'consulting',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
    color: 'navy',
    gradient: 'from-navy-400 to-navy-700',
    bg: 'bg-slate-50',
    border: 'border-slate-100',
    text: 'text-navy-900',
  },
];

export default function Services() {
  const { t } = useTranslation();

  return (
    <div className="pt-18">
      {/* Page Hero */}
      <section className="bg-navy-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 to-sky-dark/20" />
        <div className="container-wide relative z-10 text-center">
          <AnimatedSection>
            <span className="section-badge mb-4 border border-sky-brand/30">{t('services.badge')}</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-6">
              {t('services.title')}
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">
              {t('services.subtitle')}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SERVICE_ITEMS.map((svc, i) => (
              <AnimatedSection key={svc.key} id={svc.id} animation="animate-fade-up" delay={`animate-delay-${(i % 2) * 100}`}>
                <div className={`group flex gap-6 p-8 rounded-2xl border ${svc.border} ${svc.bg} hover:shadow-md transition-all duration-300`}>
                  <div className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${svc.gradient} flex items-center justify-center text-white shadow-md`}>
                    {svc.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-navy-900 text-xl mb-3">{t(`services.${svc.key}.title`)}</h3>
                    <p className="text-gray-600 leading-relaxed">{t(`services.${svc.key}.desc`)}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection className="mt-16 text-center">
            <Link to="/contact" className="btn-primary text-base px-8 py-4">
              {t('nav.requestQuote')}
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
