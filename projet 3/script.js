
var champTache = document.getElementById("champ-tache");
var boutonAjouter = document.getElementById("btn-ajouter");
var messageErreur = document.getElementById("erreur");
var liste = document.getElementById("liste");
var compteur = document.getElementById("compteur");
var boutonsFiltre = document.getElementsByClassName("filtre");

var taches = [];


var filtreActuel = "toutes";


function sauvegarder() {
  localStorage.setItem("taches", JSON.stringify(taches));
}

function charger() {
  var donnees = localStorage.getItem("taches");
  if (donnees !== null) {
    taches = JSON.parse(donnees);
  }
}


function afficher() {
  liste.innerHTML = "";

  var nbAffichees = 0;

  for (var i = 0; i < taches.length; i++) {
    var tache = taches[i];

    if (filtreActuel === "actives" && tache.terminee) {
      continue; // on passe à la tâche suivante
    }
    if (filtreActuel === "terminees" && !tache.terminee) {
      continue;
    }

    nbAffichees++;
    liste.appendChild(creerElementTache(tache));
  }

  if (nbAffichees === 0) {
    liste.innerHTML = '<p class="vide">Aucune tâche à afficher.</p>';
  }

  var restantes = 0;
  for (var j = 0; j < taches.length; j++) {
    if (!taches[j].terminee) {
      restantes++;
    }
  }
  if (restantes <= 1) {
    compteur.textContent = restantes + " tâche restante";
  } else {
    compteur.textContent = restantes + " tâches restantes";
  }
}

function creerElementTache(tache) {
  var li = document.createElement("li");
  if (tache.terminee) {
    li.classList.add("terminee");
  }

  var caseCocher = document.createElement("input");
  caseCocher.type = "checkbox";
  caseCocher.checked = tache.terminee;
  caseCocher.addEventListener("change", function () {
    basculerTache(tache.id);
  });

  var texte = document.createElement("span");
  texte.className = "texte";
  texte.textContent = tache.texte; 

  var btnModifier = document.createElement("button");
  btnModifier.className = "btn-modifier";
  btnModifier.textContent = "Modifier";
  btnModifier.addEventListener("click", function () {
    modifierTache(tache.id);
  });

  // Bouton supprimer
  var btnSupprimer = document.createElement("button");
  btnSupprimer.className = "btn-supprimer";
  btnSupprimer.textContent = "Supprimer";
  btnSupprimer.addEventListener("click", function () {
    supprimerTache(tache.id);
  });

  li.appendChild(caseCocher);
  li.appendChild(texte);
  li.appendChild(btnModifier);
  li.appendChild(btnSupprimer);

  return li;
}

function ajouterTache() {
  var texte = champTache.value.trim(); 

  if (texte === "") {
    messageErreur.textContent = "Veuillez saisir une tâche.";
    return;
  }

  messageErreur.textContent = "";

  var nouvelleTache = {
    id: Date.now(), 
    texte: texte,
    terminee: false
  };

  taches.push(nouvelleTache);
  champTache.value = "";
  champTache.focus();

  sauvegarder();
  afficher();
}

function basculerTache(id) {
  for (var i = 0; i < taches.length; i++) {
    if (taches[i].id === id) {
      taches[i].terminee = !taches[i].terminee; 
    }
  }
  sauvegarder();
  afficher();
}

function supprimerTache(id) {
  var nouveauTableau = [];
  for (var i = 0; i < taches.length; i++) {
    if (taches[i].id !== id) {
      nouveauTableau.push(taches[i]);
    }
  }
  taches = nouveauTableau;
  sauvegarder();
  afficher();
}

function modifierTache(id) {
  for (var i = 0; i < taches.length; i++) {
    if (taches[i].id === id) {
      var nouveauTexte = prompt("Modifier la tâche :", taches[i].texte);

      if (nouveauTexte !== null && nouveauTexte.trim() !== "") {
        taches[i].texte = nouveauTexte.trim();
      }
    }
  }
  sauvegarder();
  afficher();
}

boutonAjouter.addEventListener("click", ajouterTache);

champTache.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    ajouterTache();
  }
});

for (var i = 0; i < boutonsFiltre.length; i++) {
  boutonsFiltre[i].addEventListener("click", function () {
    filtreActuel = this.getAttribute("data-filtre");

    for (var j = 0; j < boutonsFiltre.length; j++) {
      boutonsFiltre[j].classList.remove("actif");
    }
    this.classList.add("actif");

    afficher();
  });
}

charger();
afficher();
