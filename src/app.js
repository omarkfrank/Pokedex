import { fetchPokemonPage } from "./api/pokemonService.js";
import { createCard } from "./components/Card/card.js";
import { showError } from "./components/Error/errorHandler.js";
import {
  showSkeletons,
  removeSkeletons,
} from "./components/Skeleton/skeleton.js";

let currentPage = 1;
const limit = 12;
let isLoading = false; // 🔥 controle de requisição

// Inicialização

export function initApp() {
  loadPage(currentPage);
}

// Carrega uma página específica

async function loadPage(page) {
  if (isLoading) return; // 🔥 evita múltiplos cliques

  const container = document.getElementById("pokedex");
  const totalPages = Math.ceil(151 / limit);

  // Validação de página
  if (page < 1 || page > totalPages) return;

  isLoading = true;

  container.classList.remove("fade-in");
  container.classList.add("fade-out");

  showSkeletons(container, limit);

  try {
    const { pokemons, total } = await fetchPokemonPage(page, limit);

    removeSkeletons(container);
    container.innerHTML = "";

    pokemons.forEach((p) => {
      container.appendChild(createCard(p));
    });

    renderPagination(page, total);

    // Animação suave
    container.classList.remove("fade-out");

    setTimeout(() => {
      container.classList.add("fade-in");
    }, 50);

    currentPage = page;
  } catch (error) {
    removeSkeletons(container);
    showError("Erro ao carregar Pokémon. Tente novamente.", container);
  } finally {
    isLoading = false;
  }
}

// Renderiza paginação completa

function renderPagination(page, total) {
  const totalPages = Math.ceil(total / limit);
  const nav = document.getElementById("pagination");

  let pagesHTML = "";

  for (let p = 1; p <= totalPages; p++) {
    pagesHTML += `
      <button class="page-btn ${p === page ? "active" : ""}" data-page="${p}">
        ${p}
      </button>
    `;
  }

  nav.innerHTML = `
    <button id="firstPage" ${page === 1 ? "disabled" : ""}>Início</button>
    <button id="prevPage"  ${page === 1 ? "disabled" : ""}>Anterior</button>

    <div class="pages">
      ${pagesHTML}
    </div>

    <button id="nextPage" ${page === totalPages ? "disabled" : ""}>Próxima</button>
    <button id="lastPage" ${page === totalPages ? "disabled" : ""}>Fim</button>
  `;

  // Eventos dos botões
  document.getElementById("firstPage").onclick = () => loadPage(1);
  document.getElementById("prevPage").onclick = () => loadPage(currentPage - 1);
  document.getElementById("nextPage").onclick = () => loadPage(currentPage + 1);
  document.getElementById("lastPage").onclick = () => loadPage(totalPages);

  document.querySelectorAll(".page-btn").forEach((btn) => {
    btn.onclick = () => {
      const selected = Number(btn.dataset.page);
      loadPage(selected);
    };
  });
}
