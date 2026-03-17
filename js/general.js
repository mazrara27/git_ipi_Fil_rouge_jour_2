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

  // Charger le header
fetch("../header.html")
  .then(response => response.text())
  .then(data => {
    document.body.insertAdjacentHTML("afterbegin", data);
  });

