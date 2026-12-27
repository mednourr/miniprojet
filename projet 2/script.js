var boutonMenu = document.getElementById("btn-menu");
var menu = document.getElementById("menu");

boutonMenu.addEventListener("click", function () {
  menu.classList.toggle("ouvert");
});

var liens = menu.getElementsByTagName("a");
for (var i = 0; i < liens.length; i++) {
  liens[i].addEventListener("click", function () {
    menu.classList.remove("ouvert");
  });
}


var formulaire = document.getElementById("formulaire");

formulaire.addEventListener("submit", function (event) {
  event.preventDefault();

  var nom = document.getElementById("nom").value.trim();
  var date = document.getElementById("date").value;
  var personnes = document.getElementById("personnes").value;

  document.getElementById("erreur-nom").textContent = "";
  document.getElementById("erreur-date").textContent = "";
  document.getElementById("erreur-personnes").textContent = "";
  document.getElementById("message").textContent = "";

  var formulaireValide = true;

  if (nom === "") {
    document.getElementById("erreur-nom").textContent = "Le nom est obligatoire.";
    formulaireValide = false;
  } else if (nom.length < 2) {
    document.getElementById("erreur-nom").textContent = "Le nom doit contenir au moins 2 caractères.";
    formulaireValide = false;
  }

  if (date === "") {
    document.getElementById("erreur-date").textContent = "Veuillez choisir une date.";
    formulaireValide = false;
  } else {
    var dateChoisie = new Date(date);
    var aujourdhui = new Date();
    aujourdhui.setHours(0, 0, 0, 0); 

    if (dateChoisie < aujourdhui) {
      document.getElementById("erreur-date").textContent = "La date ne peut pas être dans le passé.";
      formulaireValide = false;
    }
  }

  if (personnes === "") {
    document.getElementById("erreur-personnes").textContent = "Indiquez le nombre de personnes.";
    formulaireValide = false;
  } else if (personnes < 1 || personnes > 12) {
    document.getElementById("erreur-personnes").textContent = "Le nombre doit être entre 1 et 12.";
    formulaireValide = false;
  }

  if (formulaireValide) {
    document.getElementById("message").textContent =
      "Merci " + nom + " ! Votre réservation pour " + personnes +
      " personne(s) le " + date + " est enregistrée.";
    formulaire.reset();
  }
});
