// ===== Partie B : liste de tâches =====

const bienvenue = document.querySelector("#bienvenue");
const formTache = document.querySelector("#form-tache");
const champTache = document.querySelector("#nouvelle-tache");
const message = document.querySelector("#message");
const chargement = document.querySelector("#chargement");
const liste = document.querySelector("#liste");
const compteur = document.querySelector("#compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");

let taches = [];
let filtreActif = "toutes";
let minuteurMessage;

// Étape 6 : accueil de l'utilisateur
const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");

if (!username) {
  window.location.href = "login.html";
} else {
  bienvenue.textContent = `Bienvenue, ${username} !`;
}

// Étape 7 : chargement des tâches
async function chargerTaches() {
  try {
    const reponse = await fetch("data/taches.json");
    if (!reponse.ok) {
      throw new Error(`Erreur HTTP ${reponse.status}`);
    }
    taches = await reponse.json();
    afficherTaches();
  } catch (erreur) {
    message.textContent = "Impossible de charger les tâches.";
    message.classList.add("erreur");
  } finally {
    chargement.hidden = true;
  }
}

// Étapes 8 et 12 : affichage des tâches selon le filtre
function afficherTaches() {
  liste.innerHTML = "";

  const tachesVisibles = taches.filter(t => {
    if (filtreActif === "afaire") return !t.terminee;
    if (filtreActif === "terminees") return t.terminee;
    return true;
  });

  tachesVisibles.forEach(tache => {
    const li = document.createElement("li");

    const caseACocher = document.createElement("input");
    caseACocher.type = "checkbox";
    caseACocher.checked = tache.terminee;
    caseACocher.dataset.index = taches.indexOf(tache);

    const span = document.createElement("span");
    span.textContent = tache.texte;

    if (tache.terminee) li.classList.add("terminee");

    li.append(caseACocher, span);
    liste.append(li);
  });

  afficherCompteur();
}

// Affiche un message, avec effacement automatique après 2 s si demandé
function afficherMessage(texte, estErreur, temporaire) {
  clearTimeout(minuteurMessage);
  message.textContent = texte;
  message.classList.toggle("erreur", estErreur);
  if (temporaire) {
    minuteurMessage = setTimeout(() => (message.textContent = ""), 2000);
  }
}

// Étape 9 : ajout d'une tâche
formTache.addEventListener("submit", e => {
  e.preventDefault();

  const texte = champTache.value.trim();
  if (texte === "") return;

  const existe = taches.find(t => t.texte.toUpperCase() === texte.toUpperCase());
  if (existe) {
    afficherMessage("Cette tâche existe déjà.", true, false);
    return;
  }

  taches.push({ texte: texte, terminee: false });
  champTache.value = "";
  afficherTaches();
  afficherMessage("Tâche ajoutée ✔", false, true);
});

// Étape 10 : cocher une tâche (délégation)
liste.addEventListener("change", e => {
  if (e.target.type === "checkbox") {
    taches[e.target.dataset.index].terminee = e.target.checked;
    afficherTaches();
  }
});

// Étape 11 : compteur
function afficherCompteur() {
  const nbTerminees = taches.reduce((total, t) => (t.terminee ? total + 1 : total), 0);
  compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}

// Étape 12 : boutons de filtre
boutonsFiltre.forEach(boutonFiltre => {
  boutonFiltre.addEventListener("click", () => {
    filtreActif = boutonFiltre.dataset.filtre;
    boutonsFiltre.forEach(b => b.classList.remove("actif"));
    boutonFiltre.classList.add("actif");
    afficherTaches();
  });
});

// Bonus : supprimer les tâches terminées (bouton créé en JavaScript)
const boutonSupprimer = document.createElement("button");
boutonSupprimer.type = "button";
boutonSupprimer.textContent = "Supprimer les tâches terminées";
compteur.after(boutonSupprimer);

boutonSupprimer.addEventListener("click", () => {
  taches = taches.filter(t => !t.terminee);
  afficherTaches();
});

// Bonus : message d'au revoir à la déconnexion
const lienDeconnexion = document.querySelector('a[href="login.html"]');

if (lienDeconnexion) {
  lienDeconnexion.addEventListener("click", e => {
    e.preventDefault();
    bienvenue.textContent = `À bientôt, ${username} !`;
    setTimeout(() => (window.location.href = "login.html"), 1000);
  });
}

chargerTaches();
