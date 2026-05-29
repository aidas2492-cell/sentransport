import { useState, useEffect } from 'react';
import './App.css';
import Header from './Header';
import Footer from './Footer';
import Recherche from './Recherche';
import LigneBus from './LigneBus';
import DetailLigne from './DetailLigne';
import Carte from './Carte';

function App() {
  // États pour les données (Lab 5)
  const [lignes, setLignes] = useState([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  
  // États pour l'interface
  const [recherche, setRecherche] = useState("");
  const [ligneSelectionnee, setLigneSelectionnee] = useState(null);

  // Chargement des données depuis Flask (Lab 5)
  useEffect(() => {
    fetch("http://localhost:5000/lignes")
      .then(response => {
        if (!response.ok) {
          throw new Error(`Erreur serveur : ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        setLignes(data);
        setChargement(false);
      })
      .catch(error => {
        console.error("Erreur fetch:", error);
        setErreur(error.message);
        setChargement(false);
      });
  }, []);

  // Gestion du clic sur une ligne
  function handleClickLigne(ligne) {
    if (ligneSelectionnee && ligneSelectionnee.id === ligne.id) {
      setLigneSelectionnee(null);
    } else {
      setLigneSelectionnee(ligne);
    }
  }

  // Filtrage des lignes
  const lignesFiltrees = lignes.filter(ligne =>
    ligne.depart.toLowerCase().includes(recherche.toLowerCase()) ||
    ligne.arrivee.toLowerCase().includes(recherche.toLowerCase()) ||
    ligne.numero.includes(recherche)
  );

  // Écran de chargement
  if (chargement) {
    return (
      <div className="App">
        <Header />
        <main className="contenu">
          <div className="loader-container">
            <div className="loader"></div>
            <p className="message-chargement">Chargement des lignes de bus...</p>
          </div>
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
            <p>❌ Impossible de charger les lignes.</p>
            <p className="erreur-detail">{erreur}</p>
            <p>💡 Vérifiez que le serveur Flask est lancé : <code>python api/app.py</code></p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Affichage principal
  return (
    <div className="App">
      <Header />
      <main className="contenu">
        <Recherche valeur={recherche} onChange={setRecherche} />
        
        <p className="resultat-recherche">
          📊 {lignesFiltrees.length} ligne{lignesFiltrees.length > 1 ? 's' : ''} trouvée{lignesFiltrees.length > 1 ? 's' : ''}
        </p>

        <div className="lignes-liste">
          {lignesFiltrees.map(ligne => (
            <LigneBus
              key={ligne.id}
              numero={ligne.numero}
              depart={ligne.depart}
              arrivee={ligne.arrivee}
              arrets={ligne.arrets}
              estSelectionnee={ligneSelectionnee?.id === ligne.id}
              onClick={() => handleClickLigne(ligne)}
            />
          ))}
        </div>

        {ligneSelectionnee && <DetailLigne ligne={ligneSelectionnee} />}
        
        {/* Composant Carte du Lab 6 */}
        <Carte />
      </main>
      <Footer />
    </div>
  );
}

export default App;