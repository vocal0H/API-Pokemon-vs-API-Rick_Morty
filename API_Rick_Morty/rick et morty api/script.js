let currentPage = 1; // On garde en mémoire la page actuelle (commence à 1)

// On crée une fonction magique appelée displayCharacters qui va afficher les personnages
const displayCharacters = async (page = 1) => {                                                 
  const reponse = await fetch(`https://rickandmortyapi.com/api/character?page=${page}`); // On récupère les données de la bonne page
 
  const data = await reponse.json();                                                    // Quand on a la réponse, on la transforme en données lisibles (du JSON)
  console.log(data.info);
  const characters = data.results;                                                      // on prend la liste des personnages
  const charactersContainer = document.querySelector(".characters");                   // ds le HTML On cherche dans la page un endroit qui a la classe .characters pour y mettre tous les personnages
  charactersContainer.innerHTML = "";                                                  // On vide les anciens personnages avant d'afficher les nouveaux

  characters.forEach((character) => {                                                  // Pour chaque personnage, on va créer une petite carte avec son image et ses infos
    console.log(character);                                                            // On affiche le personnage dans la console
    const characterElement = document.createElement("div");                            // On crée une boîte vide pour notre personnage
    characterElement.classList.add("character-card");                                  // On donne à cette boîte la classe 'character-card' (ça aidera à la décorer avec du CSS)

    /* 
       On remplit la boîte avec l’image et plein d’infos : le nom, l’espèce, l’origine et l’endroit actuel du personnage
       On utilise du HTML directement dans le code avec innerHTML, ce qui est plus rapide que createElement à chaque fois
    */
    characterElement.innerHTML = `                                            
      <img src="${character.image}" alt="${character.name}" class="image" />
      <div class="container_info">
        <h3>${character.name}</h3>
        <p>${character.species}</p>
        <p>${character.origin.name}</p>
        <p>${character.location.name}</p>
      </div>
    `;
    charactersContainer.appendChild(characterElement); // On ajoute notre personnage à la page, dans l’endroit prévu (le container).
  });

  updatePagination(data.info.pages); // On met à jour les boutons de pagination
};

// Fonction pour créer les boutons Précédent / Suivant
const updatePagination = (totalPages) => {
  const paginationContainer = document.querySelector(".pagination"); // On cherche la zone pagination
  paginationContainer.innerHTML = ""; // On efface les anciens boutons

  const prevBtn = document.createElement("button");  // On crée le bouton précédent
  prevBtn.textContent = "← Précédent";
  prevBtn.disabled = currentPage === 1;              // On le désactive si on est déjà à la première page
  prevBtn.addEventListener("click", () => {
    if (currentPage > 1) {
      currentPage--;
      displayCharacters(currentPage);                // On recharge les personnages de la page précédente
    }
  });

  const nextBtn = document.createElement("button");  // On crée le bouton suivant
  nextBtn.textContent = "Suivant →";
  nextBtn.disabled = currentPage === totalPages;     // On le désactive si on est à la dernière page
  nextBtn.addEventListener("click", () => {
    if (currentPage < totalPages) {
      currentPage++;
      displayCharacters(currentPage);                // On recharge les personnages de la page suivante
    }
  });

  // On ajoute les boutons dans la page
  paginationContainer.appendChild(prevBtn);
  paginationContainer.appendChild(document.createTextNode(` Page ${currentPage} sur ${totalPages} `));
  paginationContainer.appendChild(nextBtn);
};

displayCharacters(); // On affiche les personnages de la page 1 au chargement
