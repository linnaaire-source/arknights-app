import './OperatorCard.css';

function OperatorCard({ name, rarity, role, imageUrl, description, faction }) {
  const renderStars = () => {
    return '⭐'.repeat(rarity);
  };

  return (
    <div className="operator-card">
      <div className="operator-image-container">
        <div className="operator-image" style={{ background: `linear-gradient(135deg, #2d3561 0%, #1a1f3a 100%)` }}>
          <span className="operator-placeholder">{name.charAt(0)}</span>
        </div>
        <div className="operator-rarity">{renderStars()}</div>
      </div>
      
      <div className="operator-info">
        <h3 className="operator-name">{name}</h3>
        <div className="operator-role-badge">{role}</div>
        <p className="operator-faction">{faction}</p>
        <p className="operator-description">{description}</p>
      </div>
    </div>
  );
}

export default OperatorCard;
