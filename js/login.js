// ===== Partie A : page de connexion =====

// Étape 1 : sélection des éléments
const formulaire = document.querySelector("#formulaire");
const champUsername = document.querySelector("#username");
const champPassword = document.querySelector("#password");
const erreurPassword = document.querySelector("#erreur-password");
const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");

const MOT_DE_PASSE = "javascript2026";
const longueurValide = password => password.length >= 8;
const MESSAGE_COURT = "Le mot de passe doit contenir au moins 8 caractères.";

// Étape 2 : validation en direct
champPassword.addEventListener("input", () => {
  erreurPassword.textContent = longueurValide(champPassword.value) ? "" : MESSAGE_COURT;
});

// Étape 3 : lance une erreur si la saisie est incorrecte
function verifierSaisie(username, password) {
  if (username === "" || password === "") {
    throw new Error("Veuillez remplir tous les champs.");
  }
  if (!longueurValide(password)) {
    throw new Error(MESSAGE_COURT);
  }
}

// Bonus : une attente sous forme de Promise
const attendre = ms => new Promise(resolve => setTimeout(resolve, ms));

// Étape 4 : faux serveur (réponse après 1,5 s)
function verifierConnexion(username, password) {
  return new Promise((resolve, reject) => {
    attendre(1500).then(() => {
      if (password === MOT_DE_PASSE) {
        resolve(username);
      } else {
        reject(new Error("Nom d'utilisateur ou mot de passe incorrect."));
      }
    });
  });
}

// Étape 5 : envoi du formulaire
formulaire.addEventListener("submit", async e => {
  e.preventDefault();

  const username = champUsername.value.trim();
  const password = champPassword.value;

  try {
    verifierSaisie(username, password);
    bouton.disabled = true;
    bouton.textContent = "Connexion…";
    message.textContent = "";
    message.classList.remove("erreur");

    await verifierConnexion(username, password);
    window.location.href = `todo.html?username=${encodeURIComponent(username)}`;
  } catch (erreur) {
    message.textContent = erreur.message;
    message.classList.add("erreur");
  } finally {
    bouton.disabled = false;
    bouton.textContent = "Se connecter";
  }
});
