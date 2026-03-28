export default function OldTermsCard({ title, items, onSelect }) {
  return (
    <div className="old-terms-card">
      <h3>{title}</h3>

      <div className="old-terms-list">
        {items.map((item, index) => (
          <div
            key={index}
            className="old-terms-chip"
            onClick={() => onSelect(item)}
          >
            {item.date}
          </div>
        ))}
      </div>
    </div>
  );
}