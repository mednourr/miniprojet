
// FONCTION 1

themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeBtn.innerHTML = "☀️";
    } else {
        themeBtn.innerHTML = "🌙";
    }

});


// FONCTION 2

topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// FORMULAIRE

form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

     nom = document.getElementById("nom").value.trim();
     email = document.getElementById("email").value.trim();
     message = document.getElementById("message").value.trim();

    let resultat = document.getElementById("resultat");

    if (nom == "" || email == "" || message == "") {

        resultat.style.color = "red";
        resultat.innerHTML = "Veuillez remplir tous les champs.";

    } else if (!email.includes("@") || !email.includes(".")) {

        resultat.style.color = "red";
        resultat.innerHTML = "Veuillez saisir un email valide.";

    } else {

        resultat.style.color = "green";
        resultat.innerHTML = "Votre formulaire est valide !";

        form.reset();

    }

});
