function LigneBus({ numero, depart, arrivee, arrets, estSelectionnee, onClick }) {
  return (
    <div 
      className={`ligne-bus ${estSelectionnee ? 'selected' : ''}`}
      onClick={onClick}
    >
      <div className="ligne-numero">{numero}</div>
      <div className="ligne-info">
        <span className="ligne-ville">{depart}</span>
        <span className="ligne-fleche">→</span>
        <span className="ligne-ville">{arrivee}</span>
        <span className="ligne-arrets">({arrets} arrêts)</span>
      </div>
    </div>
  );
}

export default LigneBus;