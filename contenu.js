// ============================================================
//  CONTENU DU CALENDRIER — c'est le seul fichier à modifier
// ============================================================
//  Pour chaque jour, tu peux remplir :
//    titre  : le titre affiché en haut de la case ouverte
//    texte  : le message (tu peux faire des retours à la ligne avec \n)
//    image  : une image (mets le fichier dans le dossier "images/"
//             et écris par ex. "images/jour1.jpg") — facultatif
//    lien   : un lien (une chanson, une vidéo…) — facultatif
//    lienTexte : le texte du bouton du lien — facultatif
//
//  Une case laissée vide affiche un petit message par défaut.
//  Les cases s'ouvrent automatiquement à partir de minuit (heure de Paris).
// ============================================================

const ANNEE = 2026;

const JOURS = {
  1:  { titre: "Jour 1", texte: "Premier jour ✨ (à remplir)" },
  2:  { titre: "", texte: "" },
  3:  { titre: "", texte: "" },
  4:  { titre: "", texte: "" },
  5:  { titre: "", texte: "" },
  6:  { titre: "", texte: "" },
  7:  { titre: "", texte: "" },
  8:  { titre: "", texte: "" },
  9:  { titre: "", texte: "" },
  10: { titre: "", texte: "" },
  11: { titre: "", texte: "" },
  12: { titre: "", texte: "" },
  13: { titre: "", texte: "" },
  14: { titre: "", texte: "" },
  15: { titre: "", texte: "" },
  16: { titre: "", texte: "" },
  17: { titre: "", texte: "" },
  18: { titre: "", texte: "" },
  19: { titre: "", texte: "" },
  20: { titre: "", texte: "" },
  21: { titre: "", texte: "" },
  22: { titre: "", texte: "" },
  23: { titre: "", texte: "" },
  24: { titre: "Joyeux Noël", texte: "(à remplir)" },
};

// Exemple complet :
//  5: {
//    titre: "Notre chanson",
//    texte: "Tu te souviens ?\nRendez-vous ce soir à 20 h.",
//    image: "images/jour5.jpg",
//    lien: "https://www.youtube.com/watch?v=...",
//    lienTexte: "Écouter",
//  },
