var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
function fetchCharacterById(id) {
    return __awaiter(this, void 0, void 0, function* () {
        const res = yield fetch(`http://localhost:3000/characters/${id}`);
        return res.json();
    });
}
function renderCharacterDetails(character) {
    const container = document.getElementById("characterDetails");
    if (!container)
        return;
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
document.addEventListener("DOMContentLoaded", () => __awaiter(void 0, void 0, void 0, function* () {
    const params = new URLSearchParams(window.location.search);
    const characterId = params.get("id");
    if (characterId) {
        const character = yield fetchCharacterById(characterId);
        renderCharacterDetails(character);
    }
}));
export {};
