const labels = { overdue: 'Overdue', 'due-soon': 'Due soon', upcoming: 'Upcoming', paid: 'Paid' };

export default function DueItem({ due, onEdit, onDelete, onPay }) {
  return (
    <div className={`card item ${due.state}`}>
      <div>
        <h4>{due.title}</h4>
        <small>
          {due.category} • {new Date(due.dueDate).toLocaleDateString('en-IN')}
          {due.notes && ` • ${due.notes}`}
        </small>
      </div>
      <div className="right">
        <strong>₹{due.amount.toLocaleString('en-IN')}</strong>
        <span className={`badge ${due.state}`}>{labels[due.state]}</span>
        <div className="row">
          {due.status !== 'paid' && <button onClick={() => onPay(due._id)}>Mark paid</button>}
          <button className="ghost" onClick={() => onEdit(due)}>Edit</button>
          <button className="danger" onClick={() => onDelete(due._id)}>Delete</button>
        </div>
      </div>
    </div>
  );
}
