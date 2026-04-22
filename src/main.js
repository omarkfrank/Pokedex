import { fetchPokemonPage } from "./api/pokemonService.js";
import { renderPokemonCard } from "./components/Card/card.js";
import { renderError } from "./components/Error/error.js";
import { renderSkeleton } from "./components/Skeleton/skeleton.js";

// Elementos do DOM

const searchInput = document.getElementById("searchInput");
const pokedex = document.getElementById("pokedex");
const pagination = document.getElementById("pagination");

let currentPage = 1;

// Carrega a página inicial
async function loadPage(page) {
  pokedex.innerHTML = renderSkeleton(20);

  const data = await fetchPokemonPage(page);

  if (!data) {
    pokedex.innerHTML = renderError("Erro ao carregar Pokémons.");
    return;
  }

  searchInput.addEventListener("input", () => {
    const term = searchInput.value.toLowerCase();

    const cards = document.querySelectorAll(".card");

    cards.forEach((card) => {
      const name = card
        .querySelector(".pokemon-name")
        .textContent.toLowerCase();

      // mostra ou esconde
      card.style.display = name.includes(term) ? "block" : "none";
    });
  });

  const { pokemons, total, pageSize } = data;

  pokedex.innerHTML = pokemons.map((p) => renderPokemonCard(p)).join("");

  renderPagination(page, total, pageSize);
}

// Função para renderizar a paginação
function renderPagination(page, total, pageSize) {
  const totalPages = Math.ceil(total / pageSize);

  let html = "";

  if (page > 1) {
    html += `<button data-page="1">Início</button>`;
    html += `<button data-page="${page - 1}">Anterior</button>`;
  }

  for (let i = 1; i <= totalPages; i++) {
    html += `<button data-page="${i}" class="${i === page ? "active" : ""}">
                    ${i}
                 </button>`;
  }

  if (page < totalPages) {
    html += `<button data-page="${page + 1}">Próxima</button>`;
    html += `<button data-page="${totalPages}">Fim</button>`;
  }

  // Atualiza o HTML da paginação

  pagination.innerHTML = html;

  // Adiciona eventos aos botões de paginação
  document.querySelectorAll("#pagination button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetPage = Number(btn.dataset.page);

      pokedex.classList.add("fade-out");

      setTimeout(() => {
        currentPage = targetPage;
        loadPage(targetPage);
        pokedex.classList.remove("fade-out");
      }, 300);
    });
  });
}

loadPage(currentPage);
