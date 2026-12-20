const { CATEGORIES } = require('../models/Due');

// partial = true for updates (fields optional, but if present must be valid)
const validateDue = (partial = false) => (req, res, next) => {
  const { title, amount, dueDate, category } = req.body;
  const errors = [];

  if (!partial || title !== undefined) {
    if (typeof title !== 'string' || !title.trim()) errors.push('Title is required');
  }
  if (!partial || amount !== undefined) {
    if (amount === '' || amount === null || isNaN(Number(amount)) || Number(amount) < 0)
      errors.push('Amount must be a number >= 0');
  }
  if (!partial || dueDate !== undefined) {
    if (!dueDate || isNaN(new Date(dueDate).getTime())) errors.push('A valid due date is required');
  }
  if (category !== undefined && !CATEGORIES.includes(category)) {
    errors.push(`Category must be one of: ${CATEGORIES.join(', ')}`);
  }

  if (errors.length) return res.status(400).json({ message: errors.join('. ') });
  next();
};

module.exports = { validateDue };
