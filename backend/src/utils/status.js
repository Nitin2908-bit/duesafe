const DAY = 24 * 60 * 60 * 1000;

// Returns: 'paid' | 'overdue' | 'due-soon' | 'upcoming'
function getDueState(due, now = new Date()) {
  if (due.status === 'paid') return 'paid';
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);
  const dueDay = new Date(due.dueDate);
  dueDay.setHours(0, 0, 0, 0);
  const diffDays = Math.round((dueDay - today) / DAY);
  if (diffDays < 0) return 'overdue';
  if (diffDays <= 3) return 'due-soon';
  return 'upcoming';
}

module.exports = { getDueState };
