const Due = require('../models/Due');
const { getDueState } = require('../utils/status');

const withState = (due) => ({ ...due.toObject(), state: getDueState(due) });
const allowed = ['title', 'amount', 'category', 'dueDate', 'notes'];
const pick = (body) => Object.fromEntries(Object.entries(body).filter(([k]) => allowed.includes(k)));

// GET /api/dues?status=overdue|due-soon|upcoming|paid&category=&search=
exports.getDues = async (req, res, next) => {
  try {
    const { status, category, search } = req.query;
    const query = { user: req.userId };
    if (category) query.category = category;
    if (search) query.title = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };

    const dues = await Due.find(query).sort({ dueDate: 1 });
    let result = dues.map(withState);
    if (status) result = result.filter((d) => d.state === status);
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.getStats = async (req, res, next) => {
  try {
    const dues = (await Due.find({ user: req.userId })).map(withState);
    const sum = (list) => list.reduce((t, d) => t + d.amount, 0);
    const by = (s) => dues.filter((d) => d.state === s);
    res.json({
      total: dues.length,
      pendingAmount: sum(dues.filter((d) => d.status === 'pending')),
      overdue: by('overdue').length,
      dueSoon: by('due-soon').length,
      paid: by('paid').length,
    });
  } catch (err) {
    next(err);
  }
};

exports.createDue = async (req, res, next) => {
  try {
    const due = await Due.create({ ...pick(req.body), user: req.userId });
    res.status(201).json(withState(due));
  } catch (err) {
    next(err);
  }
};

exports.updateDue = async (req, res, next) => {
  try {
    const due = await Due.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      pick(req.body),
      { new: true, runValidators: true }
    );
    if (!due) return res.status(404).json({ message: 'Due not found' });
    res.json(withState(due));
  } catch (err) {
    next(err);
  }
};

exports.markPaid = async (req, res, next) => {
  try {
    const due = await Due.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { status: 'paid' },
      { new: true }
    );
    if (!due) return res.status(404).json({ message: 'Due not found' });
    res.json(withState(due));
  } catch (err) {
    next(err);
  }
};

exports.deleteDue = async (req, res, next) => {
  try {
    const due = await Due.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!due) return res.status(404).json({ message: 'Due not found' });
    res.json({ message: 'Due deleted' });
  } catch (err) {
    next(err);
  }
};