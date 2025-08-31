import type { Character } from "./types.js";

async function fetchCharacterById(id: string): Promise<Character> {
  const res = await fetch(`http://localhost:3000/characters/${id}`);
  return res.json();
}

function renderCharacterDetails(character: Character): void {
    const container = document.getElementById("characterDetails");
    if (!container) return;
    container.innerHTML = `
        <img src="${character.image}" alt="${character.name}" style="max-width:300px;">
        <h2>${character.name}</h2>
        <p><strong>Race:</strong> ${character.race}</p>
        <p><strong>Gender:</strong> ${character.gender}</p>
        <p><strong>Ki:</strong> ${character.ki}</p>
        <p><strong>Max Ki:</strong> ${character.maxKi}</p>
        <p><strong>Affiliation:</strong> ${character.affiliation}</p>
        <p><strong>Description:</strong> ${character.description}</p>
        <a href="index.html">Back</a>
    `;
}


document.addEventListener("DOMContentLoaded", async () => {
  const params = new URLSearchParams(window.location.search);
  const characterId = params.get("id");

  if (characterId) {
    const character = await fetchCharacterById(characterId);
    renderCharacterDetails(character);
  }
});
