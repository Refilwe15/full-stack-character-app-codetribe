import type { Character } from "./types.js";

async function fetchCharacters(): Promise<Character[]> {
  const res = await fetch("http://localhost:3000/characters");
  return res.json();
}

function renderCharacters(characters: Character[]): void {
  const grid = document.getElementById("characterGrid") as HTMLElement;
  grid.innerHTML = "";

  characters.forEach((character) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${character.image}" alt="${character.name}">
      <h3>${character.name}</h3>
      <p>Race: ${character.race}</p>
      <a href="details.html?id=${character.id}">See More</a>
    `;
    grid.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  const characters = await fetchCharacters();
  renderCharacters(characters);
});
