// on recupere notre id
const root = document.getElementById("root");



//!On fetch une api , ensemble de données dont on accede aux données via une url
const url = "https://tyradex.vercel.app/api/v1/pokemon";


// Fonction fetchPokemon qui va aller chercher les Pokémon

let fetchPokemon = async () => {                    // asynchrone (attendre avant d'executer la suite)
    const reponse = await fetch(url);               // apres recuperation des données, je converti
    const data = await reponse.json();              // une fois qu’on a la réponse, je converti en json (ce n'est plus un tableau, je recupere les données dans le tableau)
    //  console.log(reponse);
    console.log(data);                              // On affiche toutes les infos Pokémon dans la console pour les voir

    data.slice(1).forEach((pokemon) => {            // slice permet de supprimer le premier element
        // console.log(pokemon.name.jp);

        // createElement (different de innerHTML)


        let card = document.createElement('div');   // On fabrique une carte vide pour notre Pokémon
        let h2 = document.createElement('h2');      // On prépare un titre (nom du Pokémon)
        h2.textContent = pokemon.name.fr;           // On écrit le nom du Pokémon en français sur la carte
        let img = document.createElement('img');    // On crée un espace pour une image
        img.src = pokemon.sprites.regular;          // On met l’image du Pokémon dans cet espace
        card.appendChild(img);                      // On colle l’image et le nom sur la carte
        card.appendChild(h2);

        
        const types = pokemon.types;                     // On regarde quels sont les types de ce Pokémon (comme Feu, Eau, Plante…)
        types.forEach((type) => {                        /*  Pour chaque type que le Pokémon a, on va faire quelque chose */
            console.log(type.name);                
            let span = document.createElement('span');   // On crée une petite étiquette pour le type
            span.textContent = type.name;                // On écrit le nom du type dans cette étiquette
            card.appendChild(span);                      // On colle cette étiquette sur la carte Pokémon
        });

        card.classList.add('card');                      // On donne à la carte une classe CSS 'card', pour pouvoir la décorer plus tard
        root.appendChild(card);                          // On ajoute cette carte à notre grande boîte (le root), pour l’afficher sur la page
        

    })
}
fetchPokemon();