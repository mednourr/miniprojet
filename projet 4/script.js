var donnees = {
  longueur: {
    nom: "Longueur",
    unites: {
      mm: { nom: "Millimètre (mm)", facteur: 0.001 },
      cm: { nom: "Centimètre (cm)", facteur: 0.01 },
      m:  { nom: "Mètre (m)", facteur: 1 },
      km: { nom: "Kilomètre (km)", facteur: 1000 },
      pouce: { nom: "Pouce (in)", facteur: 0.0254 },
      mile:  { nom: "Mile (mi)", facteur: 1609.344 }
    }
  },
  masse: {
    nom: "Masse",
    unites: {
      mg: { nom: "Milligramme (mg)", facteur: 0.001 },
      g:  { nom: "Gramme (g)", facteur: 1 },
      kg: { nom: "Kilogramme (kg)", facteur: 1000 },
      t:  { nom: "Tonne (t)", facteur: 1000000 },
      livre: { nom: "Livre (lb)", facteur: 453.592 }
    }
  },
  temperature: {
    nom: "Température",
    unites: {
      C: { nom: "Celsius (°C)" },
      F: { nom: "Fahrenheit (°F)" },
      K: { nom: "Kelvin (K)" }
    }
  },
  devise: {
    nom: "Devises",
    unites: {
      TND: { nom: "Dinar tunisien (TND)", facteur: 1 },
      EUR: { nom: "Euro (EUR)", facteur: 3.4 },
      USD: { nom: "Dollar américain (USD)", facteur: 3.1 },
      GBP: { nom: "Livre sterling (GBP)", facteur: 3.9 }
    }
  }
};

var selectCategorie = document.getElementById("categorie");
var champValeur = document.getElementById("valeur");
var selectDepart = document.getElementById("unite-depart");
var selectArrivee = document.getElementById("unite-arrivee");
var boutonInverser = document.getElementById("btn-inverser");
var zoneResultat = document.getElementById("resultat");
var messageErreur = document.getElementById("erreur");
var note = document.getElementById("note");

function remplirUnites() {
  var categorie = selectCategorie.value;
  var unites = donnees[categorie].unites;

  selectDepart.innerHTML = "";
  selectArrivee.innerHTML = "";

  for (var code in unites) {
    selectDepart.innerHTML += '<option value="' + code + '">' + unites[code].nom + "</option>";
    selectArrivee.innerHTML += '<option value="' + code + '">' + unites[code].nom + "</option>";
  }

  selectArrivee.selectedIndex = 1;

  if (categorie === "devise") {
    note.textContent = "Taux indicatifs saisis dans le programme (objet JavaScript).";
  } else {
    note.textContent = "";
  }

  convertir();
}
function convertirTemperature(valeur, depart, arrivee) {
  var celsius;

  if (depart === "C") {
    celsius = valeur;
  } else if (depart === "F") {
    celsius = (valeur - 32) * 5 / 9;
  } else {
    celsius = valeur - 273.15; 
  }

  if (arrivee === "C") {
    return celsius;
  } else if (arrivee === "F") {
    return celsius * 9 / 5 + 32;
  } else {
    return celsius + 273.15;
  }
}

function convertirAvecFacteur(valeur, depart, arrivee, categorie) {
  var unites = donnees[categorie].unites;
  var valeurReference = valeur * unites[depart].facteur;
  return valeurReference / unites[arrivee].facteur;
}

function formater(nombre) {
  return nombre.toLocaleString("fr-FR", { maximumFractionDigits: 4 });
}

function convertir() {
  var categorie = selectCategorie.value;
  var depart = selectDepart.value;
  var arrivee = selectArrivee.value;

  var texte = champValeur.value.trim().replace(",", ".");

  messageErreur.textContent = "";
  champValeur.classList.remove("invalide");

  if (texte === "") {
    zoneResultat.textContent = "-";

    messageErreur.textContent = "Veuillez saisir une valeur.";
    return;
  }

  if (isNaN(texte)) {
    zoneResultat.textContent = "-";
    messageErreur.textContent = "Erreur : la valeur doit être un nombre.";
    champValeur.classList.add("invalide");
    return;
  }

  var valeur = Number(texte);

  if (categorie === "temperature" && convertirTemperature(valeur, depart, "K") < 0) {
    zoneResultat.textContent = "-";
    messageErreur.textContent = "Erreur : température inférieure au zéro absolu.";
    champValeur.classList.add("invalide");
    return;
  }

  var resultat;
  if (categorie === "temperature") {
    resultat = convertirTemperature(valeur, depart, arrivee);
  } else {
    resultat = convertirAvecFacteur(valeur, depart, arrivee, categorie);
  }

  zoneResultat.textContent =
    formater(valeur) + " " + depart + " = " + formater(resultat) + " " + arrivee;
}

function inverser() {
  var temporaire = selectDepart.value;
  selectDepart.value = selectArrivee.value;
  selectArrivee.value = temporaire;
  convertir();
}

selectCategorie.addEventListener("change", remplirUnites);
champValeur.addEventListener("input", convertir); // résultat dynamique à chaque frappe
selectDepart.addEventListener("change", convertir);
selectArrivee.addEventListener("change", convertir);
boutonInverser.addEventListener("click", inverser);

remplirUnites();
