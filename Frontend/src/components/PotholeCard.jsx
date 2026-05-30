import "../styles/potholeCard.css";

function PotholeCard({
  pothole,
  isAuthority = false,
  onStatusUpdate,
}) {
  const getSeverityClass = (severity) => {
    switch (severity.toLowerCase()) {
      case 'severe': return 'badge-high';
      case 'moderate': return 'badge-medium';
      default: return 'badge-low';
    }
  };

  const getStatusClass = (status) => {
    switch (status.toLowerCase()) {
      case 'fixed': return 'badge-fixed';
      case 'in_progress': return 'badge-progress';
      default: return 'badge-pending';
    }
  };

  return (
    <div className="pothole-card">
      <div className="card-image-container">
        <img src={pothole.imageUrl} alt="Pothole" className="pothole-image" />
        <div className="card-badges">
          <span className={`badge ${getSeverityClass(pothole.severity)}`}>
            {pothole.severity}
          </span>
          <span className={`badge ${getStatusClass(pothole.status)}`}>
            {pothole.status.replace('_', ' ')}
          </span>
        </div>
      </div>

      <div className="card-content">
        <p className="card-description">{pothole.description}</p>
        
        <div className="card-metadata">
          {/* Show the region this pothole belongs to */}
          {pothole.region && (
            <div className="metadata-item">
              <span className="metadata-icon">🗺️</span>
              <span className="metadata-text region-tag">{pothole.region}</span>
            </div>
          )}
          <div className="metadata-item">
            <span className="metadata-icon">📍</span>
            <span className="metadata-text">
              {pothole.location?.lat.toFixed(4)}, {pothole.location?.lng.toFixed(4)}
            </span>
          </div>
          <div className="metadata-item">
            <span className="metadata-icon">📅</span>
            <span className="metadata-text">
              {new Date(pothole.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        {isAuthority && (
          <div className="card-actions">
            <p className="actions-label">Update Status:</p>
            <div className="status-buttons">
              <button
                className={`status-btn btn-pending ${pothole.status === 'pending' ? 'active' : ''}`}
                onClick={() => onStatusUpdate(pothole._id, "pending")}
                title="Set to Pending"
              >
                ⏳
              </button>
              <button
                className={`status-btn btn-progress ${pothole.status === 'in_progress' ? 'active' : ''}`}
                onClick={() => onStatusUpdate(pothole._id, "in_progress")}
                title="Set to In Progress"
              >
                🛠️
              </button>
              <button
                className={`status-btn btn-fixed ${pothole.status === 'fixed' ? 'active' : ''}`}
                onClick={() => onStatusUpdate(pothole._id, "fixed")}
                title="Set to Fixed"
              >
                ✅
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PotholeCard;