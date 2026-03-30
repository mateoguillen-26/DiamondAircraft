import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import AnimatedSection from '../components/AnimatedSection';

const FREIGHT_TYPES   = ['Air Freight', 'Ocean Freight', 'Ground', 'Courier / Express', 'Customer Pickup'];
const SHIP_VIA        = ['Express', 'Standard', 'Economy', 'AOG Priority', 'Customer Account'];
const CONDITIONS      = ['Serviceable', 'As Removed', 'Overhauled', 'New / OEM', 'Repaired'];

const EMPTY_PART = { partNumber: '', description: '', qty: '', freightType: '', condition: '', location: '', weight: '', shipVia: '' };

function ContactForm() {
  const { t } = useTranslation();

  const [personal, setPersonal] = useState({ name: '', email: '', phone: '', company: '' });
  const [parts, setParts]       = useState([{ ...EMPTY_PART }]);
  const [notes, setNotes]       = useState('');
  const [status, setStatus]     = useState('idle'); // idle | sending | success | error
  const [errors, setErrors]     = useState({});

  const handlePersonal = (e) => {
    setPersonal(p => ({ ...p, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(er => ({ ...er, [e.target.name]: '' }));
  };

  const handlePart = (idx, field, val) => {
    setParts(ps => ps.map((p, i) => i === idx ? { ...p, [field]: val } : p));
  };

  const addPart    = () => setParts(ps => [...ps, { ...EMPTY_PART }]);
  const removePart = (idx) => setParts(ps => ps.filter((_, i) => i !== idx));

  const validate = () => {
    const errs = {};
    if (!personal.name.trim())  errs.name  = 'Full name is required.';
    if (!personal.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personal.email))
      errs.email = 'A valid business email is required.';
    if (parts[0].partNumber === '' && parts[0].description === '')
      errs.parts = 'Please fill in at least one part number or description.';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus('sending');
    setErrors({});

    const payload = {
      name:    personal.name.trim(),
      email:   personal.email.trim(),
      company: personal.company.trim(),
      subject: 'Parts Quote Request',
      message: `
Phone: ${personal.phone || 'N/A'}
Company: ${personal.company || 'N/A'}

--- PARTS REQUESTED ---
${parts.map((p, i) => `
Part ${i + 1}:
  Part Number : ${p.partNumber || 'N/A'}
  Description : ${p.description || 'N/A'}
  Qty         : ${p.qty || 'N/A'}
  Condition   : ${p.condition || 'N/A'}
  Freight Type: ${p.freightType || 'N/A'}
  Location    : ${p.location || 'N/A'}
  Weight      : ${p.weight || 'N/A'}
  Ship Via    : ${p.shipVia || 'N/A'}
`).join('\n')}

Notes: ${notes || 'N/A'}
      `.trim(),
    };

    try {
      const res  = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) {
          const em = {};
          data.errors.forEach(e => { em[e.field] = e.message; });
          setErrors(em);
          setStatus('idle');
        } else { setStatus('error'); }
        return;
      }
      setStatus('success');
    } catch { setStatus('error'); }
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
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

  const inp = (err) =>
    `w-full px-4 py-3 rounded-xl border text-gray-900 text-sm bg-gray-50 placeholder-gray-400
     focus:outline-none focus:ring-2 focus:ring-sky-brand/30 focus:border-sky-brand transition-colors
     ${err ? 'border-red-400 bg-red-50' : 'border-gray-200'}`;

  const sel = `w-full px-4 py-3 rounded-xl border border-gray-200 text-gray-900 text-sm bg-gray-50
               focus:outline-none focus:ring-2 focus:ring-sky-brand/30 focus:border-sky-brand
               transition-colors cursor-pointer`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">

      {/* ── Personal Info ── */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-full bg-sky-brand flex items-center justify-center text-white text-xs font-bold">1</div>
          <h3 className="text-navy-900 font-bold text-base">Personal Info</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5">{t('contact.form.name')} *</label>
            <input type="text" name="name" value={personal.name} onChange={handlePersonal}
              className={inp(errors.name)} placeholder="John Smith" />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5">{t('contact.form.email')} *</label>
            <input type="email" name="email" value={personal.email} onChange={handlePersonal}
              className={inp(errors.email)} placeholder="john@airline.com" />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5">Phone Number</label>
            <input type="tel" name="phone" value={personal.phone} onChange={handlePersonal}
              className={inp(false)} placeholder="+1 (305) 000-0000" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1.5">{t('contact.form.company')}</label>
            <input type="text" name="company" value={personal.company} onChange={handlePersonal}
              className={inp(false)} placeholder="Airline / MRO / Engine Shop" />
          </div>
        </div>
      </div>

      <div className="border-t border-gray-100" />

      {/* ── Shipment Info ── */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-sky-brand flex items-center justify-center text-white text-xs font-bold">2</div>
            <h3 className="text-navy-900 font-bold text-base">Request Your Quote</h3>
          </div>
          <span className="text-xs text-gray-400">{parts.length} part(s)</span>
        </div>

        {errors.parts && (
          <div className="mb-3 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600">
            {errors.parts}
          </div>
        )}

        <div className="space-y-5">
          {parts.map((part, idx) => (
            <div key={idx} className="bg-gray-50 border border-gray-100 rounded-2xl p-5 relative">
              {parts.length > 1 && (
                <button type="button" onClick={() => removePart(idx)}
                  className="absolute top-3 right-3 w-6 h-6 rounded-full bg-red-100 text-red-500
                             hover:bg-red-500 hover:text-white flex items-center justify-center
                             text-xs font-bold transition-all duration-150">
                  ✕
                </button>
              )}
              <p className="text-xs text-sky-brand font-bold uppercase tracking-wider mb-3">
                Part #{idx + 1}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Part Number</label>
                  <input type="text" value={part.partNumber}
                    onChange={e => handlePart(idx, 'partNumber', e.target.value)}
                    className={inp(false)} placeholder="e.g. CFM56-5B-FAN" />
                </div>
                <div className="sm:col-span-2 lg:col-span-2">
                  <label className="block text-xs font-medium text-gray-500 mb-1">Description</label>
                  <input type="text" value={part.description}
                    onChange={e => handlePart(idx, 'description', e.target.value)}
                    className={inp(false)} placeholder="Fan Module, QEC Kit, etc." />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Qty</label>
                  <input type="number" min="1" value={part.qty}
                    onChange={e => handlePart(idx, 'qty', e.target.value)}
                    className={inp(false)} placeholder="1" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Freight Type</label>
                  <select value={part.freightType} onChange={e => handlePart(idx, 'freightType', e.target.value)} className={sel}>
                    <option value="">Select...</option>
                    {FREIGHT_TYPES.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Preferred Condition</label>
                  <select value={part.condition} onChange={e => handlePart(idx, 'condition', e.target.value)} className={sel}>
                    <option value="">Select...</option>
                    {CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-gray-500 mb-1">Location of Preference</label>
                  <input type="text" value={part.location}
                    onChange={e => handlePart(idx, 'location', e.target.value)}
                    className={inp(false)} placeholder="City, Country or Region" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Weight (lbs)</label>
                  <input type="text" value={part.weight}
                    onChange={e => handlePart(idx, 'weight', e.target.value)}
                    className={inp(false)} placeholder="0.00" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Ship Via</label>
                  <select value={part.shipVia} onChange={e => handlePart(idx, 'shipVia', e.target.value)} className={sel}>
                    <option value="">Select...</option>
                    {SHIP_VIA.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button type="button" onClick={addPart}
          className="mt-4 flex items-center gap-2 text-sky-brand text-sm font-semibold
                     hover:text-sky-dark transition-colors duration-150 group">
          <span className="w-6 h-6 rounded-full border-2 border-sky-brand group-hover:bg-sky-brand
                           group-hover:text-white flex items-center justify-center text-xs font-bold
                           transition-all duration-200">+</span>
          Add another part
        </button>
      </div>

      <div className="border-t border-gray-100" />

      {/* ── Notes ── */}
      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1.5">Notes</label>
        <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3}
          className={inp(false)}
          placeholder="Any additional information about urgency, timeline, or special requirements..." />
      </div>

      {status === 'error' && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600">
          {t('contact.form.errorBody')}
        </div>
      )}

      <button type="submit" disabled={status === 'sending'}
        className="btn-primary w-full py-4 text-base disabled:opacity-60 disabled:cursor-not-allowed
                   hover:shadow-xl hover:shadow-sky-brand/25 hover:-translate-y-0.5 transition-all duration-200 group">
        {status === 'sending' ? (
          <>
            <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            {t('contact.form.sending')}
          </>
        ) : (
          <>
            Get a Quote
            <svg className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
    <div className="pt-24">
      {/* Hero */}
      <section className="bg-navy-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-pattern opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900 to-sky-dark/20" />
        <div className="container-wide relative z-10 text-center">
          <AnimatedSection>
            <span className="section-badge mb-4 border border-sky-brand/30">{t('contact.badge')}</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-4">
              {t('contact.title')}
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">{t('contact.subtitle')}</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main */}
      <section className="py-16 bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

            {/* Form — wider */}
            <div className="lg:col-span-3">
              <AnimatedSection animation="animate-slide-right">
                <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
                  <ContactForm />
                </div>
              </AnimatedSection>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2">
              <AnimatedSection animation="animate-slide-left">
                <div className="space-y-5">

                  {/* AOG card */}
                  <div className="bg-navy-900 rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-sky-brand/10 rounded-full blur-2xl" />
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                        <span className="text-red-400 text-xs font-bold uppercase tracking-wider">AOG Priority Line</span>
                      </div>
                      <a href="tel:+13052043409"
                        className="block text-white text-2xl font-black hover:text-sky-brand transition-colors duration-150 mb-1">
                        +1.305.204.3409
                      </a>
                      <p className="text-sky-brand text-sm font-semibold mb-1">Ext. 1022</p>
                      <p className="text-gray-400 text-xs">24 hours / 365 days</p>
                    </div>
                  </div>

                  {/* Info cards */}
                  {[
                    { label: 'General Sales',  val: 'Sales@diamondaircraft.us',    href: 'mailto:Sales@diamondaircraft.us', icon: 'email' },
                    { label: 'AOG Email',       val: 'Aog@diamondaircraft.us',      href: 'mailto:Aog@diamondaircraft.us',  icon: 'email', hot: true },
                    { label: 'Direct Line',     val: '+1 305 456 8400',             href: 'tel:+13054568400',               icon: 'phone' },
                    { label: 'Business Hours',  val: 'Mon–Fri: 8am – 6pm EST',      icon: 'clock' },
                    { label: 'Address',         val: '11003 NW 33rd St.\nDoral, FL 33172, USA', icon: 'pin' },
                  ].map(info => (
                    <div key={info.label}
                      className="group bg-gray-50 border border-gray-100 rounded-xl p-4 flex items-start gap-3
                                 hover:border-sky-brand/30 hover:bg-white hover:shadow-md transition-all duration-200">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0
                                      ${info.hot ? 'bg-red-100 text-red-500' : 'bg-sky-brand/10 text-sky-brand'}`}>
                        {info.icon === 'email' && (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                        )}
                        {info.icon === 'phone' && (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                        )}
                        {info.icon === 'clock' && (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        )}
                        {info.icon === 'pin' && (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        )}
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium mb-0.5">{info.label}</p>
                        {info.href ? (
                          <a href={info.href}
                            className={`text-sm font-semibold transition-colors duration-150
                                       ${info.hot ? 'text-red-500 hover:text-red-700' : 'text-navy-900 hover:text-sky-brand'}`}>
                            {info.val}
                          </a>
                        ) : (
                          <p className="text-sm font-semibold text-navy-900 whitespace-pre-line">{info.val}</p>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Cert badges */}
                  <div className="bg-sky-brand/5 border border-sky-brand/20 rounded-xl p-4">
                    <p className="text-xs font-bold text-sky-brand uppercase tracking-wider mb-3">Compliance</p>
                    <div className="flex flex-wrap gap-2">
                      {['ASA-100', 'FAA 8130-3', 'EASA Form 1', 'FAA AC 00-56'].map(c => (
                        <span key={c} className="px-3 py-1 bg-white border border-sky-brand/20 text-navy-900 text-xs font-semibold rounded-lg
                                                  hover:bg-sky-brand hover:text-white hover:border-sky-brand transition-all duration-200 cursor-default">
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
