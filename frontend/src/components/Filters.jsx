export default function Filters({ filters, onChange }) {
  const set = (key) => (e) => onChange({ ...filters, [key]: e.target.value });
  return (
    <div className="filters">
      <input placeholder="Search title..." value={filters.search} onChange={set('search')} />
      <select value={filters.status} onChange={set('status')}>
        <option value="">All status</option>
        <option value="overdue">Overdue</option>
        <option value="due-soon">Due soon</option>
        <option value="upcoming">Upcoming</option>
        <option value="paid">Paid</option>
      </select>
      <select value={filters.category} onChange={set('category')}>
        <option value="">All categories</option>
        {['bill', 'emi', 'fees', 'subscription', 'rent', 'other'].map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
    </div>
  );
}
