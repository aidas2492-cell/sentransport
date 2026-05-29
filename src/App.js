import { useState, useEffect } from 'react';  // ← AJOUTER useEffect
import DetailLigne from './DetailLigne';
import Recherche from './Recherche';
import './App.css';
import Header from './Header';
import Footer from './Footer';
import LigneBus from './LigneBus';
import Carte from './Carte';

function App() {
  // ÉTATS pour l'API (à ajouter)
  const [lignes, setLignes] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  
  // ÉTATS existants
  const [recherche, setRecherche] = useState("");
  const [ligneSelectionnee, setLigneSelectionnee] = useState(null);

  // CHARGEMENT des données depuis Flask
  useEffect(() => {
    fetch("http://localhost:5000/lignes")
      .then(response => {
        if (!response.ok) {
          throw new Error("Erreur serveur : " + response.status);
        }
        return response.json();
      })
      .then(data => {
        setLignes(data);
        setChargement(false);
      })
      .catch(error => {
        setErreur(error.message);
        setChargement(false);
      });
  }, []);

  // Fonction de gestion du clic (déplacée AVANT le return)
  function handleClickLigne(ligne) {
    if (ligneSelectionnee && ligneSelectionnee.id === ligne.id) {
      setLigneSelectionnee(null);
    } else {
      setLigneSelectionnee(ligne);
    }
  }

  // Filtrer les lignes
  const lignesFiltrees = lignes.filter(l =>
    l.depart?.toLowerCase().includes(recherche.toLowerCase()) ||
    l.arrivee?.toLowerCase().includes(recherche.toLowerCase()) ||
    l.numero?.includes(recherche)
  );

  // Écran de chargement
  if (chargement) {
    return (
      <div className="App">
        <Header />
        <main className="contenu">
          <p className="message-chargement">Chargement des lignes...</p>
        </main>
        <Footer />
      </div>
    );
  }

  // Écran d'erreur
  if (erreur) {
    return (
      <div className="App">
        <Header />
        <main className="contenu">
          <div className="message-erreur">
            <p>Impossible de charger les lignes.</p>
            <p className="erreur-detail">{erreur}</p>
            <p>Vérifiez que le serveur Flask est lancé (python api/app.py).</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Écran normal
  return (
    <div className="App">
      <Header />
      <main className="contenu">
        <Recherche valeur={recherche} onChange={setRecherche} />
        
        <p className="resultat-recherche">
          {lignesFiltrees.length} ligne{lignesFiltrees.length > 1 ? 's' : ''} trouvée{lignesFiltrees.length > 1 ? 's' : ''}
        </p>

        {lignesFiltrees.map(ligne => (
          <LigneBus
            key={ligne.id}
            numero={ligne.numero}
            depart={ligne.depart}
            arrivee={ligne.arrivee}
            arrets={ligne.arrets}
            estSelectionnee={ligneSelectionnee && ligneSelectionnee.id === ligne.id}
            onClick={() => handleClickLigne(ligne)}
          />
        ))}
        
        {ligneSelectionnee && <DetailLigne ligne={ligneSelectionnee} />}
        
        <Carte />
      </main>
      <Footer />
    </div>
  );
}

export default App;