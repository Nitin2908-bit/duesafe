import DueItem from './DueItem';

export default function DueList({ dues, onEdit, onDelete, onPay }) {
  if (!dues.length) return <p className="empty">No dues found. Add one above 👆</p>;
  return (
    <div className="list">
      {dues.map((d) => (
        <DueItem key={d._id} due={d} onEdit={onEdit} onDelete={onDelete} onPay={onPay} />
      ))}
    </div>
  );
}
