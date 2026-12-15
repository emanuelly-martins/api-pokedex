const waterPokemonIds = [7, 9, 54, 130, 131, 134];

    async function loadWaterCards() {
      const grid = document.getElementById('cards-grid');

      try {
        const requests = waterPokemonIds.map(id =>
          fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then(res => res.json())
        );

        const pokemons = await Promise.all(requests);
        grid.innerHTML = '';

        pokemons.forEach(pokemon => {
          const formattedId = `#${String(pokemon.id).padStart(3, '0')}`;
          const name = pokemon.name.toUpperCase();
          const hpStat = pokemon.stats.find(s => s.stat.name === 'hp');
          const hp = hpStat ? hpStat.base_stat : 50;

          const image =
            pokemon.sprites.other['official-artwork'].front_default ||
            pokemon.sprites.front_default;

          const heightMeters = (pokemon.height / 10).toFixed(1);
          const weightKg = (pokemon.weight / 10).toFixed(1);

          const typesHtml = pokemon.types
            .map(t => `<span class="type-badge type-${t.type.name}">${t.type.name}</span>`)
            .join('');

          const card = document.createElement('article');
          card.className = 'tcg-card';
          card.innerHTML = `
            <div class="tcg-inner">
              <div class="tcg-top">
                <span class="poke-id-name">${formattedId} ${name}</span>
                <span class="poke-hp">HP ${hp}</span>
              </div>

              <div class="tcg-art-box">
                <img src="${image}" alt="${pokemon.name}">
              </div>

              <div class="tcg-types">
                ${typesHtml}
              </div>

              <div class="tcg-stats">
                Alt: ${heightMeters} m | Peso: ${weightKg} kg
              </div>
            </div>
          `;

          grid.appendChild(card);
        });
      } catch (error) {
        console.error(error);
        grid.innerHTML = '<p class="loading-msg">Erro ao carregar dados da PokéAPI.</p>';
      }
    }

    loadWaterCards();
