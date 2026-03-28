/**
 * Parts Controller
 * Currently serves static seed data.
 * When e-commerce is activated, replace with DB queries (PostgreSQL / MongoDB).
 */

const CATEGORIES = [
  { id: 'engines', label: { en: 'Engines & Components', es: 'Motores y Componentes' } },
  { id: 'apu', label: { en: 'APU', es: 'APU' } },
  { id: 'avionics', label: { en: 'Avionics', es: 'Aviónica' } },
  { id: 'airframe', label: { en: 'Airframe Parts', es: 'Partes de Célula' } },
  { id: 'landing-gear', label: { en: 'Landing Gear', es: 'Tren de Aterrizaje' } },
  { id: 'hydraulics', label: { en: 'Hydraulics', es: 'Hidráulica' } },
];

const PARTS_SEED = [
  {
    id: 'p001',
    sku: 'CFM56-3-CORE',
    category: 'engines',
    title: { en: 'CFM56-3 Engine Core', es: 'Núcleo de Motor CFM56-3' },
    description: {
      en: 'Serviceable CFM56-3 engine core, fully traceable with FAA 8130-3 documentation. Ideal for MROs and engine shops targeting the B737 Classic fleet.',
      es: 'Núcleo de motor CFM56-3 utilizable, completamente trazable con documentación FAA 8130-3. Ideal para MROs y talleres de motores de la flota B737 Classic.',
    },
    condition: 'Serviceable',
    certifications: ['FAA 8130-3', 'EASA Form 1'],
    compatibleWith: ['Boeing 737-300', 'Boeing 737-400', 'Boeing 737-500'],
    availability: 'In Stock',
    requestQuote: true,
  },
  {
    id: 'p002',
    sku: 'CFM56-5B-QEC',
    category: 'engines',
    title: { en: 'CFM56-5B QEC Kit', es: 'Kit QEC CFM56-5B' },
    description: {
      en: 'Complete QEC (Quick Engine Change) kit for CFM56-5B. All components are serviceable and come with full traceability documentation.',
      es: 'Kit QEC completo para CFM56-5B. Todos los componentes son utilizables y vienen con documentación de trazabilidad completa.',
    },
    condition: 'Serviceable',
    certifications: ['FAA 8130-3', 'EASA Form 1'],
    compatibleWith: ['Airbus A320', 'Airbus A321', 'Airbus A319'],
    availability: 'Available',
    requestQuote: true,
  },
  {
    id: 'p003',
    sku: 'CFM56-7B-FAN',
    category: 'engines',
    title: { en: 'CFM56-7B Fan Module', es: 'Módulo de Fan CFM56-7B' },
    description: {
      en: 'Serviceable fan module for CFM56-7B engines. Inspected and tagged per ASA-100 quality standards.',
      es: 'Módulo de fan utilizable para motores CFM56-7B. Inspeccionado y etiquetado según los estándares de calidad ASA-100.',
    },
    condition: 'As Removed',
    certifications: ['FAA 8130-3'],
    compatibleWith: ['Boeing 737-600', 'Boeing 737-700', 'Boeing 737-800', 'Boeing 737-900'],
    availability: 'Limited',
    requestQuote: true,
  },
];

const getParts = (req, res) => {
  const { category, condition, search, page = 1, limit = 12 } = req.query;

  let results = [...PARTS_SEED];

  if (category) {
    results = results.filter(p => p.category === category);
  }

  if (condition) {
    results = results.filter(p => p.condition.toLowerCase() === condition.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(p =>
      p.sku.toLowerCase().includes(q) ||
      p.title.en.toLowerCase().includes(q) ||
      p.title.es.toLowerCase().includes(q) ||
      (p.compatibleWith || []).some(c => c.toLowerCase().includes(q))
    );
  }

  const total = results.length;
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const offset = (pageNum - 1) * limitNum;
  const paginated = results.slice(offset, offset + limitNum);

  res.json({
    data: paginated,
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum),
    },
  });
};

const getPartById = (req, res) => {
  const part = PARTS_SEED.find(p => p.id === req.params.id);
  if (!part) {
    return res.status(404).json({ error: 'Part not found' });
  }
  res.json({ data: part });
};

const getCategories = (req, res) => {
  res.json({ data: CATEGORIES });
};

module.exports = { getParts, getPartById, getCategories };
