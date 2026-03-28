import "../Settings.css";

export default function VersionModal({ isOpen, onClose, data }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="version-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="modal-header">
          <h3>{data.title}</h3>
          <span className="modal-date">{data.date}</span>
        </div>

        {/* Content */}
        <div className="modal-content">
          {data.content}
        </div>

        {/* Actions */}
        <div className="modal-actions">
          <button className="btn-green" style ={{cursor:"pointer"}}>Re-Active</button>
          <button className="btn-grey" style ={{cursor:"pointer"}}>Edit</button>
          <button className="btn-grey" onClick={onClose} style ={{cursor:"pointer"}}>Cancel</button>
        </div>
      </div>
    </div>
  );
}