import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import AnimatedSection from '../components/AnimatedSection';

// Seed data for development (mirrors backend)
const SEED_PARTS = [
  {
    id: 'p001', sku: 'CFM56-3-CORE', category: 'engines',
    title: { en: 'CFM56-3 Engine Core', es: 'Núcleo de Motor CFM56-3' },
    description: {
      en: 'Serviceable CFM56-3 engine core, fully traceable with FAA 8130-3 documentation.',
      es: 'Núcleo de motor CFM56-3 utilizable, trazable con documentación FAA 8130-3.',
    },
    condition: 'Serviceable', certifications: ['FAA 8130-3', 'EASA Form 1'],
    compatibleWith: ['Boeing 737-300', 'Boeing 737-400', 'Boeing 737-500'],
    availability: 'In Stock',
  },
  {
    id: 'p002', sku: 'CFM56-5B-QEC', category: 'engines',
    title: { en: 'CFM56-5B QEC Kit', es: 'Kit QEC CFM56-5B' },
    description: {
      en: 'Complete QEC kit for CFM56-5B with full traceability documentation.',
      es: 'Kit QEC completo para CFM56-5B con documentación de trazabilidad completa.',
    },
    condition: 'Serviceable', certifications: ['FAA 8130-3', 'EASA Form 1'],
    compatibleWith: ['Airbus A320', 'Airbus A321', 'Airbus A319'],
    availability: 'Available',
  },
  {
    id: 'p003', sku: 'CFM56-7B-FAN', category: 'engines',
    title: { en: 'CFM56-7B Fan Module', es: 'Módulo de Fan CFM56-7B' },
    description: {
      en: 'Serviceable fan module for CFM56-7B engines, inspected per ASA-100.',
      es: 'Módulo de fan utilizable para motores CFM56-7B, inspeccionado según ASA-100.',
    },
    condition: 'As Removed', certifications: ['FAA 8130-3'],
    compatibleWith: ['Boeing 737-700', 'Boeing 737-800', 'Boeing 737-900'],
    availability: 'Limited',
  },
];

const AVAILABILITY_COLORS = {
  'In Stock':  { bg: 'bg-green-100',  text: 'text-green-700',  dot: 'bg-green-500' },
  'Available': { bg: 'bg-blue-100',   text: 'text-blue-700',   dot: 'bg-blue-500' },
  'Limited':   { bg: 'bg-amber-100',  text: 'text-amber-700',  dot: 'bg-amber-500' },
};

const CONDITION_COLORS = {
  'Serviceable': { bg: 'bg-sky-50',   text: 'text-sky-700' },
  'As Removed':  { bg: 'bg-gray-100', text: 'text-gray-700' },
};

function PartCard({ part }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language.startsWith('es') ? 'es' : 'en';
  const avail = AVAILABILITY_COLORS[part.availability] || AVAILABILITY_COLORS['Available'];
  const cond  = CONDITION_COLORS[part.condition] || CONDITION_COLORS['As Removed'];

  return (
    <div className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-sky-brand/30 hover:shadow-lg transition-all duration-300 flex flex-col">
      {/* Top bar */}
      <div className="bg-gradient-to-r from-navy-900 to-sky-dark p-5">
        <div className="flex items-start justify-between gap-2">
          <span className="font-mono text-sky-brand text-sm font-bold">{part.sku}</span>
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${avail.bg} ${avail.text}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${avail.dot}`} />
            {t(`common.${part.availability === 'In Stock' ? 'available' : part.availability === 'Limited' ? 'limited' : 'available'}`)}
          </span>
        </div>
        <h3 className="text-white font-bold text-lg mt-2">{part.title[lang]}</h3>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <p className="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{part.description[lang]}</p>

        {/* Condition */}
        <div className="flex items-center gap-2 mb-3">
          <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${cond.bg} ${cond.text}`}>
            {t(`common.${part.condition === 'Serviceable' ? 'serviceable' : 'asRemoved'}`)}
          </span>
        </div>

        {/* Compatibility */}
        <div className="mb-4">
          <p className="text-xs text-gray-400 font-medium mb-1.5">Compatible With</p>
          <div className="flex flex-wrap gap-1">
            {part.compatibleWith.map(ac => (
              <span key={ac} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-md font-mono">
                {ac}
              </span>
            ))}
          </div>
        </div>

        {/* Certs */}
        <div className="flex flex-wrap gap-1 mb-5">
          {part.certifications.map(c => (
            <span key={c} className="px-2 py-0.5 bg-sky-50 text-sky-700 text-xs rounded-md font-semibold border border-sky-100">
              {c}
            </span>
          ))}
        </div>

        <Link
          to="/contact"
          className="btn-primary text-sm py-2.5 w-full justify-center"
        >
          {t('common.requestQuote')}
        </Link>
      </div>
    </div>
  );
}

export default function Inventory() {
  const { t } = useTranslation();
  const [parts, setParts] = useState(SEED_PARTS);
  const [search, setSearch] = useState('');

  const filtered = parts.filter(p => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return p.sku.toLowerCase().includes(q)
      || p.title.en.toLowerCase().includes(q)
      || p.title.es.toLowerCase().includes(q)
      || p.compatibleWith.some(c => c.toLowerCase().includes(q));
  });

  return (
    <div className="pt-18">
      {/* Hero */}
      <section className="bg-navy-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 to-sky-dark/20" />
        <div className="container-wide relative z-10 text-center">
          <AnimatedSection>
            <span className="section-badge mb-4 border border-sky-brand/30">{t('nav.inventory')}</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-6">
              {t('services.inventory.title')}
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">{t('services.inventory.desc')}</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Search + Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container-wide">
          {/* Search */}
          <AnimatedSection className="mb-10">
            <div className="max-w-xl mx-auto relative">
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search by SKU, model, aircraft type..."
                className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm shadow-sm
                           focus:outline-none focus:ring-2 focus:ring-sky-brand/30 focus:border-sky-brand transition-all"
              />
              <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </AnimatedSection>

          {filtered.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <svg className="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p>No parts match your search.</p>
              <p className="text-sm mt-1">Try a different term or <Link to="/contact" className="text-sky-brand hover:underline">contact us</Link> directly.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((part, i) => (
                <AnimatedSection key={part.id} animation="animate-fade-up" delay={`animate-delay-${(i % 3) * 100}`}>
                  <PartCard part={part} />
                </AnimatedSection>
              ))}
            </div>
          )}

          {/* Notice */}
          <AnimatedSection className="mt-12 text-center">
            <div className="inline-flex items-center gap-3 bg-navy-900/5 border border-navy-900/10 rounded-xl px-6 py-4 text-sm text-gray-600">
              <svg className="w-5 h-5 text-sky-brand flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              This is a representative selection. Contact us for our complete inventory and current availability.
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
