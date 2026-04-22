export function renderPokemonCard(pokemon) {
  const mainType = pokemon.types[0].type.name;

  const types = pokemon.types
    .map((t) => `<span class="type ${t.type.name}">${t.type.name}</span>`)
    .join("");

  return `
    <div class="card ${mainType}">
      <span class="pokemon-id">#${pokemon.id}</span>

      <img 
        class="pokemon-img" 
        src="${pokemon.sprites.other["official-artwork"].front_default}" 
      />

      <h2 class="pokemon-name">${pokemon.name}</h2>

      <div class="types">
        ${types}
      </div>
    </div>
  `;
}
