import json
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Charger les données depuis les fichiers JSON
with open("lignes_ddd.json", "r") as f:
    lignes = json.load(f)

with open("arrets.json", "r") as f:
    arrets = json.load(f)

@app.route("/")
def accueil():
    return jsonify({
        "message": "Bienvenue sur l'API SenTransport !",
        "endpoints": ["/lignes", "/lignes/<id>", "/arrets", "/stats", "/lignes/recherche"]
    })

@app.route("/lignes")
def get_lignes():
    return jsonify(lignes)

@app.route("/lignes/<int:ligne_id>")
def get_ligne(ligne_id):
    ligne = next((l for l in lignes if l["id"] == ligne_id), None)
    if ligne is None:
        return jsonify({"erreur": "Ligne non trouvee"}), 404
    return jsonify(ligne)

@app.route("/arrets")
def get_arrets():
    return jsonify(arrets)  # ← UN SEUL endpoint /arrets qui renvoie le fichier JSON

@app.route("/stats")
def get_stats():
    total_lignes = len(lignes)
    total_arrets = sum(ligne.get("arrets", 0) for ligne in lignes)
    
    # Ligne avec le plus d'arrêts
    ligne_max = max(lignes, key=lambda l: l.get("arrets", 0))
    
    return jsonify({
        "total_lignes": total_lignes,
        "total_arrets": total_arrets,
        "ligne_plus_arrets": {
            "numero": ligne_max["numero"],
            "arrets": ligne_max.get("arrets", 0),
            "depart": ligne_max["depart"],
            "arrivee": ligne_max["arrivee"]
        }
    })

@app.route("/lignes/recherche")
def recherche_lignes():
    q = request.args.get("q", "").lower()
    if not q:
        return jsonify(lignes)
    
    resultats = [
        ligne for ligne in lignes 
        if q in ligne["depart"].lower() or q in ligne["arrivee"].lower()
    ]
    return jsonify(resultats)

if __name__ == "__main__":
    app.run(debug=True, port=5000)