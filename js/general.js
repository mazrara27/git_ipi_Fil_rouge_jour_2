// js/general.js

// Variable globale pour stocker la configuration
let siteConfig = null;

// 1. Fonction asynchrone pour charger la configuration (une seule fois)
async function loadConfig() {
  try {
    const response = await fetch('config.json');
    if (!response.ok) throw new Error('Config introuvable');
    siteConfig = await response.json();
  } catch (error) {
    console.error("Erreur lors du chargement du config :", error);
  }
}

// 2. Fonction asynchrone pour charger le Header
async function loadHeader() {
  try {
    const response = await fetch('header.html');
    if (!response.ok) throw new Error('Header introuvable');
    const data = await response.text();
    document.body.insertAdjacentHTML("afterbegin", data);
  } catch (error) {
    console.error("Erreur lors du chargement du header :", error);
  }
}

// 3. Fonction pour injecter le Footer avec la config
function setupFooter() {
  if (!siteConfig) return; // Si la config n'a pas chargé, on arrête
  
  const footer = document.getElementById("footer");
  if (footer) {
    footer.innerHTML = `
      <p>
        &copy; ${siteConfig.year} ${siteConfig.author}. 
        Référez-vous à <a href="${siteConfig.siteUrl}" target="_blank">${siteConfig.siteName}</a> pour plus d'informations.
      </p>
    `;
    footer.classList.add("footer");
  }
}

// 4. Fonction pour injecter les infos de contact sur la page Contact
function setupContactInfo() {
  if (!siteConfig) return;
  
  // On cible les balises spécifiques de contact.html
  const emailElement = document.getElementById("config-email");
  const phoneElement = document.getElementById("config-phone");
  
  // Si on est sur la page contact, on injecte les données avec des liens cliquables
  if (emailElement) {
    emailElement.innerHTML = `<a href="mailto:${siteConfig.email}">${siteConfig.email}</a>`;
  }
  if (phoneElement) {
    // Le replace(/\s+/g, '') enlève les espaces du numéro pour le lien "tel:"
    phoneElement.innerHTML = `<a href="tel:${siteConfig.phone.replace(/\s+/g, '')}">${siteConfig.phone}</a>`;
  }
}

// Lancement de l'application
document.addEventListener('DOMContentLoaded', async () => {
  await loadConfig(); // On attend que la config soit chargée en premier
  loadHeader();       // Charge la navigation
  setupFooter();      // Remplit le footer
  setupContactInfo(); // Remplit la page contact (si on est dessus)
});