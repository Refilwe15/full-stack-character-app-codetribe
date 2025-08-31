var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
function fetchCharacters() {
    return __awaiter(this, void 0, void 0, function* () {
        const res = yield fetch("http://localhost:3000/characters");
        return res.json();
    });
}
function renderCharacters(characters) {
    const grid = document.getElementById("characterGrid");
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
document.addEventListener("DOMContentLoaded", () => __awaiter(void 0, void 0, void 0, function* () {
    const characters = yield fetchCharacters();
    renderCharacters(characters);
}));
export {};
