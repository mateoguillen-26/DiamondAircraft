/**
 * Input validation middleware
 * When e-commerce is implemented, expand with express-validator or Zod
 */

const validateContact = (req, res, next) => {
  const { name, email, company, message, subject } = req.body;

  const errors = [];

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push({ field: 'name', message: 'Name must be at least 2 characters.' });
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push({ field: 'email', message: 'A valid email address is required.' });
  }

  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    errors.push({ field: 'message', message: 'Message must be at least 10 characters.' });
  }

  if (name && name.trim().length > 100) {
    errors.push({ field: 'name', message: 'Name is too long (max 100 chars).' });
  }

  if (message && message.trim().length > 5000) {
    errors.push({ field: 'message', message: 'Message is too long (max 5000 chars).' });
  }

  if (errors.length > 0) {
    return res.status(422).json({ errors });
  }

  // Sanitize
  req.body.name = name.trim();
  req.body.email = email.trim().toLowerCase();
  req.body.message = message.trim();
  req.body.company = company ? String(company).trim().slice(0, 200) : '';
  req.body.subject = subject ? String(subject).trim().slice(0, 200) : 'General Inquiry';

  next();
};

module.exports = { validateContact };
