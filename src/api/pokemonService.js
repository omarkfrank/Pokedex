const API_URL = "https://pokeapi.co/api/v2/pokemon";

const PAGE_SIZE = 12;
const FIRST_GEN_LIMIT = 151;

export async function fetchPokemonPage(page) {
  try {
    const offset = (page - 1) * PAGE_SIZE;

    const response = await fetch(
      `${API_URL}?limit=${PAGE_SIZE}&offset=${offset}`,
    );

    const data = await response.json();

    // 🔥 busca detalhes de cada pokemon
    const detailed = await Promise.all(
      data.results.map(async (pokemon) => {
        const res = await fetch(pokemon.url);
        return res.json();
      }),
    );

    return {
      pokemons: detailed,
      total: FIRST_GEN_LIMIT,
      pageSize: PAGE_SIZE,
    };
  } catch (error) {
    console.error(error);
    return null;
  }
}
