import { useState } from 'react';

const empty = { title: '', amount: '', category: 'bill', dueDate: '', notes: '' };

export default function DueForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(
    editing ? { ...editing, dueDate: editing.dueDate.slice(0, 10) } : empty
  );
  const [localError, setLocalError] = useState('');

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || form.amount === '' || !form.dueDate) {
      return setLocalError('Title, amount and due date are required');
    }
    setLocalError('');
    onSave({
      title: form.title,
      amount: Number(form.amount),
      category: form.category,
      dueDate: form.dueDate,
      notes: form.notes,
    });
    if (!editing) setForm(empty);
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h3>{editing ? 'Edit due' : 'Add a due'}</h3>
      {localError && <div className="error">{localError}</div>}
      <input placeholder="Title (e.g. Electricity bill)" value={form.title} onChange={set('title')} />
      <input type="number" min="0" placeholder="Amount (₹)" value={form.amount} onChange={set('amount')} />
      <select value={form.category} onChange={set('category')}>
        {['bill', 'emi', 'fees', 'subscription', 'rent', 'other'].map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <input type="date" value={form.dueDate} onChange={set('dueDate')} />
      <input placeholder="Notes (optional)" value={form.notes} onChange={set('notes')} />
      <div className="row">
        <button type="submit">{editing ? 'Update' : 'Add due'}</button>
        {editing && <button type="button" className="ghost" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
