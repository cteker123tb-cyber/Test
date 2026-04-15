// ====================================
// SCRIPT.JS — Le JavaScript de la page
// ====================================
// JavaScript permet de rendre la page interactive.
// Les lignes qui commencent par "//" sont des commentaires
// (le navigateur les ignore, c'est juste pour expliquer le code).


// --- Variable compteur ---
// Une variable stocke une valeur. Ici, on compte les clics.
let nombreDeClics = 0;

// --- Liste de messages ---
// Un tableau (array) contient plusieurs éléments entre crochets []
const messages = [
    "Bravo ! Vous venez de déclencher du JavaScript ! ⚡",
    "Excellent ! Vous êtes en train de devenir développeur ! 🚀",
    "Incroyable ! Vous maîtrisez déjà les événements web ! 🎯",
    "Fantastique ! Continuez à apprendre, vous êtes sur la bonne voie ! 🌟",
    "Wow ! Un vrai pro du clic ! Passez au prochain projet ! 🏆"
];


// --- Fonction principale ---
// Une fonction est un bloc de code qu'on peut appeler à tout moment.
// Ici, elle s'appelle quand on clique sur le bouton.
function afficherMessage() {

    // On augmente le compteur de clics de 1
    nombreDeClics = nombreDeClics + 1;

    // On sélectionne l'élément HTML avec l'id "message"
    const zoneMessage = document.getElementById("message");

    // On choisit un message selon le nombre de clics
    // Si on a cliqué plus de fois qu'il n'y a de messages,
    // on prend le dernier message de la liste
    let index = nombreDeClics - 1;
    if (index >= messages.length) {
        index = messages.length - 1;
    }

    // On affiche le message choisi dans la zone
    zoneMessage.textContent = messages[index];

    // Animation : on fait disparaître puis réapparaître le message
    zoneMessage.style.opacity = "0";  // Invisible

    // setTimeout attend un peu (100ms) avant d'exécuter le code
    setTimeout(function() {
        zoneMessage.style.opacity = "1";  // Visible
    }, 100);

    // On affiche aussi un message dans la console du navigateur
    // (Appuyez sur F12 pour voir la console !)
    console.log("Clic numéro " + nombreDeClics + " détecté !");
}
