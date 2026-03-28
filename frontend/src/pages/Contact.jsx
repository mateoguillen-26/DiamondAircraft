import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import AnimatedSection from '../components/AnimatedSection';

const SUBJECTS = ['aog', 'quote', 'buying', 'selling', 'consulting', 'general'];

function ContactForm() {
  const { t } = useTranslation();
  const [form, setForm] = useState({ name: '', email: '', company: '', subject: 'general', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(e => ({ ...e, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrors({});

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          const errMap = {};
          data.errors.forEach(err => { errMap[err.field] = err.message; });
          setErrors(errMap);
          setStatus('idle');
        } else {
          setStatus('error');
        }
        return;
      }
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center h-full py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-5">
          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-navy-900 mb-2">{t('contact.form.successTitle')}</h3>
        <p className="text-gray-500">{t('contact.form.successBody')}</p>
      </div>
    );
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border text-gray-900 text-sm bg-gray-50 placeholder-gray-400
     focus:outline-none focus:ring-2 focus:ring-sky-brand/30 focus:border-sky-brand transition-colors
     ${errors[field] ? 'border-red-400 bg-red-50' : 'border-gray-200'}`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('contact.form.name')} *</label>
          <input
            type="text" name="name" value={form.name} onChange={handleChange}
            className={inputClass('name')} placeholder="John Smith" required
          />
          {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('contact.form.email')} *</label>
          <input
            type="email" name="email" value={form.email} onChange={handleChange}
            className={inputClass('email')} placeholder="john@airline.com" required
          />
          {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('contact.form.company')}</label>
        <input
          type="text" name="company" value={form.company} onChange={handleChange}
          className={inputClass('company')} placeholder="Airline / MRO / Engine Shop"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('contact.form.subject')}</label>
        <select
          name="subject" value={form.subject} onChange={handleChange}
          className={`${inputClass('subject')} cursor-pointer`}
        >
          {SUBJECTS.map(s => (
            <option key={s} value={s}>{t(`contact.form.subjects.${s}`)}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">{t('contact.form.message')} *</label>
        <textarea
          name="message" value={form.message} onChange={handleChange}
          rows={5} className={inputClass('message')}
          placeholder="Describe your parts need, fleet, quantity, or timeline..."
          required
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
      </div>

      {status === 'error' && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600">
          {t('contact.form.errorBody')}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-primary w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'sending' ? (
          <>
            <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            {t('contact.form.sending')}
          </>
        ) : (
          <>
            {t('contact.form.submit')}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </>
        )}
      </button>
    </form>
  );
}

export default function Contact() {
  const { t } = useTranslation();

  return (
    <div className="pt-18">
      {/* Hero */}
      <section className="bg-navy-900 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 to-sky-dark/20" />
        <div className="container-wide relative z-10 text-center">
          <AnimatedSection>
            <span className="section-badge mb-4 border border-sky-brand/30">{t('contact.badge')}</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-6">
              {t('contact.title')}
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">{t('contact.subtitle')}</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-24 bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start">

            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatedSection animation="animate-slide-right">
                <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
                  <ContactForm />
                </div>
              </AnimatedSection>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <AnimatedSection animation="animate-slide-left">
                <div className="space-y-6">
                  {/* AOG badge */}
                  <div className="bg-navy-900 rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                      <span className="text-green-400 text-sm font-bold">{t('contact.info.aog')}</span>
                    </div>
                    <p className="text-white text-2xl font-black mb-1">{t('contact.info.phone')}</p>
                    <p className="text-gray-400 text-sm">Priority AOG line — 24 hours / 365 days</p>
                  </div>

                  {/* Info cards */}
                  {[
                    {
                      icon: (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      ),
                      label: 'Email',
                      value: t('contact.info.email'),
                      href: `mailto:${t('contact.info.email')}`,
                    },
                    {
                      icon: (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ),
                      label: 'Business Hours',
                      value: t('contact.info.hours'),
                    },
                  ].map((info) => (
                    <div key={info.label} className="bg-gray-50 border border-gray-100 rounded-xl p-5 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-sky-brand/10 flex items-center justify-center text-sky-brand flex-shrink-0">
                        {info.icon}
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium mb-0.5">{info.label}</p>
                        {info.href ? (
                          <a href={info.href} className="text-navy-900 font-semibold text-sm hover:text-sky-brand transition-colors">
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-navy-900 font-semibold text-sm">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Certifications */}
                  <div className="bg-sky-brand/5 border border-sky-brand/20 rounded-xl p-5">
                    <p className="text-xs font-bold text-sky-brand uppercase tracking-wider mb-3">Compliance</p>
                    <div className="flex flex-wrap gap-2">
                      {['ASA-100', 'FAA 8130-3', 'EASA Form 1', 'FAA AC 00-56'].map(c => (
                        <span key={c} className="px-3 py-1 bg-white border border-sky-brand/20 text-navy-900 text-xs font-semibold rounded-lg">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
