// js/general.js

fetch('../config.json')
  .then(response => response.json())
  .then(config => {
    const footer = document.getElementById("footer");

    footer.innerHTML = `
      <p>
        Copyright ${config.year} ${config.author}.
        Référez-vous à 
        <a href="${config.siteUrl}">${config.siteName}</a>
        pour plus d'informations.
      </p>
    `;
  })
  .catch(error => {
    console.error("Erreur de chargement du config :", error);
  });