// ============================================================
//  CONTENU DU CALENDRIER — c'est le seul fichier à modifier
// ============================================================
//  Pour chaque jour, tu peux remplir :
//    titre  : le titre affiché en haut de la case ouverte
//    texte  : le message (tu peux faire des retours à la ligne avec \n)
//    image  : une image (mets le fichier dans le dossier "images/"
//             et écris par ex. "images/jour1.jpg") — facultatif
//    images : plusieurs images : ["images/a.jpg", "images/b.jpg"]
//    lien   : un lien (une chanson, une vidéo…) — facultatif
//    lienTexte : le texte du bouton du lien — facultatif
//    devinette : { question, reponse: "AAAA-MM-JJ", bravo, images } — une date à deviner (plus tôt / plus tard)
//    taquin : { consigne, bravo, image } — un puzzle à glisser (image facultative)
//    revele / reveleBouton : un texte caché derrière un bouton — facultatif
//
//  Une case laissée vide affiche un petit message par défaut.
//  Les cases s'ouvrent automatiquement à partir de minuit (heure de Paris).
// ============================================================

const ANNEE = 2026;

const JOURS = {
  1:  {
    titre: "Une chanson",
    texte: "Pour ouvrir ce calendrier, une chanson.",
    lien: "https://open.spotify.com/track/280lHsl3Llvtz3Lv2YX430",
    lienTexte: "Écouter",
    reveleBouton: "Tu ne comprends pas pourquoi cette musique ?",
    revele: "Avant que tu lèves un sourcil : quand il dit que c'est une fille « difficile », ce n'est pas un reproche. C'est l'histoire d'une fille qui ne se livre pas au premier venu, qui ne donne pas son cœur comme ça, et qu'il faut mériter. (Après, j'ai une méthode bien à moi 😉)\n\nToutes les autres se laissent séduire au fil des saisons… elle, non. Et c'est justement pour ça qu'il est fou d'elle.\n\nMoi, j'adorais cette musique avant de rencontrer cette fille d'avril. Et cette année encore, nous restons fous l'un de l'autre. ❤️",
  },
  2:  {
    titre: "Toi et moi",
    texte: "Une photo de nous…",
    image: "images/jour2-a.jpg",
    devinette: {
      question: "Pour débloquer la suivante : à quelle date a été prise cette photo ?",
      reponse: "2021-08-09",
      bravo: "Trop forte, t'as gagné le droit de voir notre plus belle grimace. Vivement qu'on passe nos prochaines vacances avec des grimaces à trois ! Depuis le temps qu'on en rêve, on compte bien en profiter. ❤️",
      images: ["images/jour2-b.jpg"],
    },
  },
  3:  {
    titre: "Ce que j'aime chez nous",
    texte: "J'aime qu'on aime les mêmes choses : les jeux de société, les animés, les films, les restos, les grands jeux et les JDR, et les soirées jeux avec les copains.\n\nJ'aime qu'on ait les mêmes idées sur l'avenir : en politique, sur l'éducation et sur l'écologie.\n\nEt j'aime le merveilleux enfant qu'on a réussi à avoir ensemble. Il est quand même incroyablement BG, notre Dimitri ! 😍",
  },
  4:  { titre: "", texte: "" },
  5:  {
    titre: "Énigme",
    texte: "Aujourd'hui, ton cadeau se mérite. Trouve ce que c'est.",
    devinette: {
      type: "texte",
      question: "Je suis né d'une graine amère, au pays des dieux à plumes ; on m'a d'abord bu épicé, avant qu'on ne me fige.\nOn me range en rangs bien sages, on me brise en morceaux, et c'est pour ça qu'on m'aime.\nJ'ai une robe de papier sous une armure d'argent.\nJe fonds pour toi, mais je préfère l'ombre au soleil.\nQue suis-je ?",
      reponses: ["chocolat"],
      presque: ["cacao", "praline", "bonbon", "friandise", "sucrerie", "barre", "fève", "feve"],
      indices: [
        { apres: 3, texte: "Les Aztèques me buvaient bien avant Noël." },
        { apres: 5, texte: "On me croque carré par carré." },
        { apres: 7, texte: "Noir, au lait ou blanc… choisis ton camp." },
      ],
      bravo: "Bravo ! Ton cadeau du jour : une tablette de chocolat. 🍫 Viens la réclamer !",
    },
  },
  6:  { titre: "", texte: "" },
  7:  {
    titre: "Taquin",
    texte: "Ton cadeau du jour est en morceaux… Remets l'image en place pour le découvrir !",
    taquin: {
      consigne: "Touche une case à côté du trou pour la faire glisser.",
      bravo: "Bravo ! 🎉 Tu as gagné des cœurs en chocolat… viens les chercher ! ❤️",
    },
  },
  8:  { titre: "", texte: "" },
  9:  { titre: "", texte: "" },
  10: {
    titre: "Bon pour un film de Noël 🎬",
    texte: "Aujourd'hui, c'est toi qui choisis !\n\nCe bon te donne le droit de choisir LE film de Noël de ton choix, même le plus niais, même celui que j'ai déjà vu dix fois.\n\nJe le regarde avec toi, sous le plaid, sans râler. Promis. 🎄",
  },
  11: {
    titre: "Un puzzle en 9 pièces 🧩",
    texte: "Voici la première pièce d'un puzzle.\n\nD'ici Noël, tu en recevras 9 en tout, glissées dans certaines cases. Garde l'œil ouvert…\nL'image complète ne se dévoilera que le 24. 🎄",
  },
  12: {
    titre: "Blind test 🎧",
    texte: "Trois chansons à deviner. Trouve le titre ou l'artiste pour passer à la suivante.\nChaque mauvaise réponse te donne un indice de plus. Trouve les trois pour gagner un cadeau…",
    blindtest: {
      chansons: [
        {
          nom: "I Really Want to Stay at Your House — Rosa Walton",
          reponses: ["I really want to stay at your house", "stay at your house", "Rosa Walton"],
          lien: "",
          indices: [
            "La chanteuse fait aussi partie du duo britannique Let's Eat Grandma.",
            "Une chanson douce-amère sur quelqu'un qui n'a qu'une envie…",
            "Une chanson tirée d'un animé.",
            "Un de nos couples préférés. ❤️",
            "DAVIIIIIIIIIIIID !",
          ],
        },
        {
          nom: "Last Resort (Reimagined) — Falling In Reverse",
          reponses: ["Last Resort", "Falling in Reverse", "Ronnie Radke", "Papa Roach"],
          lien: "",
          indices: [
            "Un chanteur au look atypique.",
            "Le titre de la chanson partage un mot avec le nom d'un parc d'attractions.",
            "Une musique à tomber… à l'envers.",
            "Tu adores cette musique.",
            "THIS IS THE LAST…",
          ],
        },
        {
          nom: "Perfect Time — Hiroyuki Sawano",
          reponses: ["Perfect Time", "Hiroyuki Sawano", "Sawano"],
          lien: "",
          indices: [
            "Trop facile à deviner, on en a parlé il y a peu de temps.",
            "Twigo, c'est un méchant.",
            "Il y en a un qui a une confiance aveugle en lui.",
            "C'est aussi un animé avec un de nos couples préférés.",
            "Débo, séchons nos larmes : c'est le moment parfait… ⏱️",
          ],
        },
      ],
      bravo: "🎉 Tu as tout trouvé ! Tu gagnes : un lavage de biberons offert. Valable dès ce soir. 🍼",
    },
  },
  13: { titre: "", texte: "" },
  14: {
    titre: "Attrape-moi si tu peux 😏",
    texte: "Ton cadeau du jour est derrière ce bouton. Il suffit de cliquer dessus… facile, non ?",
    fuyant: {
      bouton: "Ouvre ton cadeau 🎁",
      essais: 20,
      fausses: [7, 14],
      bravo: "Bravo, tu m'as eu ! 🎉\n\nTon cadeau : un massage des épaules. 💆‍♀️\nAprès tous ces efforts, tu l'as bien mérité !",
    },
  },
  15: { titre: "", texte: "" },
  16: {
    titre: "Attrape les cœurs ❤️",
    texte: "Il pleut des cœurs ! Attrape-les avec le panier… mais attention aux biberons : chacun te fait perdre 2 cœurs.",
    attrape: {
      but: 100,
      vies: 3,
      consigne: "Objectif : 100 cœurs ! Glisse ton doigt pour bouger le panier. 3 biberons et c'est perdu !",
      bravo: "Bravo, 100 cœurs ! 🎉\n\nTon cadeau : je te prépare des pâtes à l'ail ! Aïe Aïe Aïe ! 🧄🍝",
    },
  },
  17: { titre: "", texte: "" },
  18: {
    titre: "Qui de nous deux ? 🤔",
    texte: "J'ai déjà répondu à toutes ces questions… Est-ce que tu vas dire pareil que moi ?",
    quinous: {
      noms: ["Alexis", "Débo"],
      questions: [
        { q: "Qui perd le plus souvent aux jeux de société ?", r: "elle" },
        { q: "Qui regarde le plus de films et de séries ?", r: "moi" },
        { q: "Qui a dit « je t'aime » en premier ?", r: "moi" },
        { q: "Qui est de plus mauvaise foi en JDR ?", r: "moi" },
        { q: "Qui a le plus de mal à choisir un restaurant ?", r: "elle" },
        { q: "Qui se lève la nuit pour Dimitri sans râler ?", r: "elle" },
        { q: "Qui pique la couverture ?", r: "moi" },
        { q: "Qui craque en premier devant un épisode triste ?", r: "elle" },
        { q: "Qui a le plus de photos de Dimitri sur son téléphone ?", r: "elle" },
        { q: "Qui a fait le premier pas ?", r: "moi" },
        { q: "Qui chante le plus faux sous la douche ?", r: "elle", c: "(Moi, je ne chante pas sous la douche 😇)" },
      ],
      bravo: "Viens me dire où tu n'es pas d'accord 😉",
    },
  },
  19: { titre: "", texte: "" },
  20: { titre: "", texte: "" },
  21: {
    titre: "Surprise ! 🎁",
    texte: "Pas de jeu aujourd'hui…\nUne surprise t'attend. Viens la chercher auprès de moi ! 😘",
  },
  22: { titre: "", texte: "" },
  23: { titre: "", texte: "" },
  24: {
    titre: "Joyeux Noël 🎄",
    texte: "Il ne te manque plus qu'une pièce…\nMais elle est sous clé. Viens me voir pour obtenir le code. 🔐",
    code: { fichier: "p/final.json", question: "Le code secret :" },
  },
};

// Exemple complet :
//  5: {
//    titre: "Notre chanson",
//    texte: "Tu te souviens ?\nRendez-vous ce soir à 20 h.",
//    image: "images/jour5.jpg",
//    lien: "https://www.youtube.com/watch?v=...",
//    lienTexte: "Écouter",
//  },

// ============================================================
//  PUZZLE — jour : [position 0-8, image de la pièce]
// ============================================================
const PUZZLE = {
  11: [0, "p/58b7551147f7.jpg"],
  13: [8, "p/e193e407c11a.jpg"],
  15: [2, "p/6934f754a648.jpg"],
  17: [6, "p/658cbe450c98.jpg"],
  19: [3, "p/38e1cba5f452.jpg"],
  20: [5, "p/664bbfd548a2.jpg"],
  22: [7, "p/3d58dab3e893.jpg"],
  23: [1, "p/06ce65100159.jpg"],
  24: [4, "code"],
};
