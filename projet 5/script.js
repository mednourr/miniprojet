var boutonsChoix = document.getElementsByClassName("btn-choix");
var scoreJoueurAffiche = document.getElementById("score-joueur");
var scoreOrdiAffiche = document.getElementById("score-ordi");
var mainJoueur = document.getElementById("main-joueur");
var mainOrdi = document.getElementById("main-ordi");
var texteResultat = document.getElementById("resultat");
var boutonReset = document.getElementById("btn-reset");
var listeHistorique = document.getElementById("historique");

var scoreJoueur = 0;
var scoreOrdi = 0;
var numeroManche = 0;
var partieTerminee = false;

var SCORE_MAX = 5;

var choixPossibles = ["pierre", "feuille", "ciseaux"];
var emojis = {
  pierre: "\u270A",   
  feuille: "\u270B",  
  ciseaux: "\u270C\uFE0F" 
};

function choixOrdinateur() {
  var index = Math.floor(Math.random() * 3);
  return choixPossibles[index];
}

function determinerResultat(joueur, ordi) {
  if (joueur === ordi) {
    return "egalite";
  }

  if (
    (joueur === "pierre" && ordi === "ciseaux") ||
    (joueur === "feuille" && ordi === "pierre") ||
    (joueur === "ciseaux" && ordi === "feuille")
  ) {
    return "gagne";
  }

  return "perdu";
}

function animer(element, classe) {
  element.classList.remove(classe);
  void element.offsetWidth; 
  element.classList.add(classe);
}

function activerBoutons(actif) {
  for (var i = 0; i < boutonsChoix.length; i++) {
    boutonsChoix[i].disabled = !actif;
  }
}

function ajouterHistorique(joueur, ordi, resultat) {
  var texteFinal;
  if (resultat === "gagne") {
    texteFinal = "gagné";
  } else if (resultat === "perdu") {
    texteFinal = "perdu";
  } else {
    texteFinal = "égalité";
  }

  var ligne = document.createElement("li");
  ligne.className = resultat;
  ligne.textContent =
    "Manche " + numeroManche + " : " + joueur + " contre " + ordi + " (" + texteFinal + ")";

  listeHistorique.insertBefore(ligne, listeHistorique.firstChild);
}

function jouer(choixJoueur) {
  if (partieTerminee) {
    return;
  }

  var choixOrdi = choixOrdinateur();
  var resultat = determinerResultat(choixJoueur, choixOrdi);
  numeroManche++;

  mainJoueur.textContent = emojis[choixJoueur];
  mainOrdi.textContent = emojis[choixOrdi];
  animer(mainJoueur, "secoue");
  animer(mainOrdi, "secoue");

  texteResultat.className = "resultat " + resultat;

  if (resultat === "gagne") {
    scoreJoueur++;
    scoreJoueurAffiche.textContent = scoreJoueur;
    animer(scoreJoueurAffiche, "rebond");
    texteResultat.textContent = "Gagné ! " + choixJoueur + " bat " + choixOrdi + ".";
  } else if (resultat === "perdu") {
    scoreOrdi++;
    scoreOrdiAffiche.textContent = scoreOrdi;
    animer(scoreOrdiAffiche, "rebond");
    texteResultat.textContent = "Perdu ! " + choixOrdi + " bat " + choixJoueur + ".";
  } else {
    texteResultat.textContent = "Égalité ! Vous avez choisi la même chose.";
  }

  ajouterHistorique(choixJoueur, choixOrdi, resultat);

  if (scoreJoueur === SCORE_MAX) {
    texteResultat.textContent = "Bravo, vous avez gagné la partie !";
    texteResultat.className = "resultat gagne";
    partieTerminee = true;
    activerBoutons(false);
  } else if (scoreOrdi === SCORE_MAX) {
    texteResultat.textContent = "L'ordinateur a gagné la partie.";
    texteResultat.className = "resultat perdu";
    partieTerminee = true;
    activerBoutons(false);
  }
}

function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  numeroManche = 0;
  partieTerminee = false;

  scoreJoueurAffiche.textContent = "0";
  scoreOrdiAffiche.textContent = "0";
  mainJoueur.textContent = "?";
  mainOrdi.textContent = "?";
  texteResultat.textContent = "À vous de jouer !";
  texteResultat.className = "resultat";
  listeHistorique.innerHTML = "";

  activerBoutons(true);
}

for (var i = 0; i < boutonsChoix.length; i++) {
  boutonsChoix[i].addEventListener("click", function () {
    // data-choix contient "pierre", "feuille" ou "ciseaux"
    jouer(this.getAttribute("data-choix"));
  });
}

boutonReset.addEventListener("click", reinitialiser);
