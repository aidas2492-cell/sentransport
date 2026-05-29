function Recherche({ valeur, onChange }) {
  return (
    <div className="recherche">
      <input
        type="text"
        placeholder="🔍 Rechercher une ligne (départ, arrivée ou numéro)..."
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
        className="recherche-input"
      />
    </div>
  );
}

export default Recherche;