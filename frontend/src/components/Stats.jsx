export default function Stats({ stats }) {
  if (!stats) return null;
  const items = [
    ['Pending amount', `₹${stats.pendingAmount.toLocaleString('en-IN')}`, ''],
    ['Overdue', stats.overdue, 'overdue'],
    ['Due soon', stats.dueSoon, 'due-soon'],
    ['Paid', stats.paid, 'paid'],
  ];
  return (
    <div className="stats">
      {items.map(([label, value, cls]) => (
        <div key={label} className={`stat ${cls}`}>
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
    </div>
  );
}
