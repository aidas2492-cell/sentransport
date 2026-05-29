function DetailLigne({ ligne }) {
  return (
    <div className="detail-ligne">
      <h3>Détails de la ligne {ligne.numero}</h3>
      <p><strong>Départ :</strong> {ligne.depart}</p>
      <p><strong>Arrivée :</strong> {ligne.arrivee}</p>
      <p><strong>Nombre d'arrêts :</strong> {ligne.arrets}</p>
      <div className="liste-arrets">
        <strong>Liste des arrêts :</strong>
        <ul>
          {ligne.listeArrets.map((arret, index) => (
            <li key={index}>{arret}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default DetailLigne;