
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
        if (mainNav.className === "open") {
            mainNav.className = "";
        } else {
            mainNav.className = "open";
        }
    });
}

/* Le formulaire existe seulement dans la page contact.html. */
const formulaire = document.getElementById("formContact");

if (formulaire) {
    formulaire.addEventListener("submit", validerFormulaire);
    formulaire.addEventListener("reset", viderMessagesErreur);
}

/* 1. Vérifier le nom et le prénom : au moins 3 lettres. */
function verifierNom() {
    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();
    const lettres = /^[A-Za-zÀ-ÿ\s'-]{3,}$/;
    let resultat = true;

    if (lettres.test(nom) === false) {
        document.getElementById("erreurNom").textContent = "Le nom doit contenir au moins 3 lettres.";
        document.getElementById("nom").className = "invalid";
        resultat = false;
    } else {
        document.getElementById("erreurNom").textContent = "";
        document.getElementById("nom").className = "valid";
    }

    if (lettres.test(prenom) === false) {
        document.getElementById("erreurPrenom").textContent = "Le prénom doit contenir au moins 3 lettres.";
        document.getElementById("prenom").className = "invalid";
        resultat = false;
    } else {
        document.getElementById("erreurPrenom").textContent = "";
        document.getElementById("prenom").className = "valid";
    }

    return resultat;
}

/* 2. Vérifier l'adresse e-mail. */
function verifierEmail() {
    const email = document.getElementById("email").value.trim();
    const positionArobase = email.indexOf("@");
    const positionPoint = email.lastIndexOf(".");

    if (positionArobase < 1 || positionPoint < positionArobase + 2 || positionPoint === email.length - 1) {
        document.getElementById("erreurEmail").textContent = "Adresse e-mail invalide (exemple@site.com).";
        document.getElementById("email").className = "invalid";
        return false;
    }

    document.getElementById("erreurEmail").textContent = "";
    document.getElementById("email").className = "valid";
    return true;
}

/* 3. Vérifier le numéro de téléphone : exactement 8 chiffres. */
function verifierTelephone() {
    const telephone = document.getElementById("telephone").value.trim();

    if (/^[0-9]{8}$/.test(telephone) === false) {
        document.getElementById("erreurTelephone").textContent = "Le téléphone doit contenir exactement 8 chiffres.";
        document.getElementById("telephone").className = "invalid";
        return false;
    }

    document.getElementById("erreurTelephone").textContent = "";
    document.getElementById("telephone").className = "valid";
    return true;
}

/* 4. Vérifier la date de naissance : obligatoire et pas dans le futur. */
function verifierDate() {
    const dateSaisie = document.getElementById("date").value;
    const dateChoisie = new Date(dateSaisie);
    const aujourdHui = new Date();
    aujourdHui.setHours(0, 0, 0, 0);

    if (dateSaisie === "" || dateChoisie > aujourdHui) {
        document.getElementById("erreurDate").textContent = "Saisissez une date valide qui n'est pas dans le futur.";
        document.getElementById("date").className = "invalid";
        return false;
    }

    document.getElementById("erreurDate").textContent = "";
    document.getElementById("date").className = "valid";
    return true;
}

/* 5. Vérifier qu'un bouton radio est sélectionné. */
function verifierGenre() {
    const genres = document.getElementsByName("genre");

    for (let i = 0; i < genres.length; i++) {
        if (genres[i].checked === true) {
            document.getElementById("erreurGenre").textContent = "";
            return true;
        }
    }

    document.getElementById("erreurGenre").textContent = "Veuillez choisir une option.";
    return false;
}

/* 6. Vérifier qu'au moins un centre d'intérêt est coché. */
function verifierInterets() {
    const interets = document.getElementsByName("interets");

    for (let i = 0; i < interets.length; i++) {
        if (interets[i].checked === true) {
            document.getElementById("erreurInterets").textContent = "";
            return true;
        }
    }

    document.getElementById("erreurInterets").textContent = "Choisissez au moins un centre d'intérêt.";
    return false;
}

/* 7. Vérifier le message : entre 10 et 300 caractères. */
function verifierMessage() {
    const message = document.getElementById("message").value.trim();

    if (message.length < 10 || message.length > 300) {
        document.getElementById("erreurMessage").textContent = "Le message doit contenir entre 10 et 300 caractères.";
        document.getElementById("message").className = "invalid";
        return false;
    }

    document.getElementById("erreurMessage").textContent = "";
    document.getElementById("message").className = "valid";
    return true;
}

/* 8. Valider le formulaire avant d'ajouter les données au tableau. */
function validerFormulaire(event) {
    event.preventDefault();

    /* Chaque fonction est appelée séparément pour afficher toutes les erreurs. */
    const nomValide = verifierNom();
    const emailValide = verifierEmail();
    const telephoneValide = verifierTelephone();
    const dateValide = verifierDate();
    const genreValide = verifierGenre();
    const interetsValides = verifierInterets();
    const messageValide = verifierMessage();

    if (nomValide && emailValide && telephoneValide && dateValide && genreValide && interetsValides && messageValide) {
        afficherDansTableau();
        viderFormulaire();
    }
}

/* 9. Afficher les informations valides dans le tableau HTML. */
function afficherDansTableau() {
    const corpsTableau = document.getElementById("resultatsBody");
    const ligne = corpsTableau.insertRow(-1);

    ligne.insertCell(0).textContent = document.getElementById("nom").value.trim();
    ligne.insertCell(1).textContent = document.getElementById("prenom").value.trim();
    ligne.insertCell(2).textContent = document.getElementById("email").value.trim();
    ligne.insertCell(3).textContent = document.getElementById("telephone").value.trim();
    ligne.insertCell(4).textContent = document.getElementById("date").value;

    const genres = document.getElementsByName("genre");
    let genreChoisi = "";
    for (let i = 0; i < genres.length; i++) {
        if (genres[i].checked === true) {
            genreChoisi = genres[i].value;
        }
    }
    ligne.insertCell(5).textContent = genreChoisi;

    const interets = document.getElementsByName("interets");
    let listeInterets = "";
    for (let j = 0; j < interets.length; j++) {
        if (interets[j].checked === true) {
            if (listeInterets !== "") {
                listeInterets = listeInterets + ", ";
            }
            listeInterets = listeInterets + interets[j].value;
        }
    }
    ligne.insertCell(6).textContent = listeInterets;
    ligne.insertCell(7).textContent = document.getElementById("formule").value;
    ligne.insertCell(8).textContent = document.getElementById("message").value.trim();

    const celluleAction = ligne.insertCell(9);
    const boutonSupprimer = document.createElement("button");
    boutonSupprimer.type = "button";
    boutonSupprimer.className = "delete-btn";
    boutonSupprimer.textContent = "Supprimer";
    boutonSupprimer.addEventListener("click", function () {
        supprimerLigne(ligne);
    });
    celluleAction.appendChild(boutonSupprimer);
}

/* 10. Vider le formulaire après une inscription valide. */
function viderFormulaire() {
    document.getElementById("formContact").reset();
}

/* Effacer les messages d'erreur quand le formulaire est réinitialisé. */
function viderMessagesErreur() {
    document.getElementById("erreurNom").textContent = "";
    document.getElementById("erreurPrenom").textContent = "";
    document.getElementById("erreurEmail").textContent = "";
    document.getElementById("erreurTelephone").textContent = "";
    document.getElementById("erreurDate").textContent = "";
    document.getElementById("erreurGenre").textContent = "";
    document.getElementById("erreurInterets").textContent = "";
    document.getElementById("erreurMessage").textContent = "";
}

/* 11. Supprimer une inscription du tableau. */
function supprimerLigne(ligne) {
    ligne.parentNode.removeChild(ligne);
}
