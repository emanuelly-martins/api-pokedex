// ==========================================
// POKÉCARDS TCG - CONSUMO DA POKÉAPI
// ELEMENTO FOGO
// ==========================================

const API_BASE = "https://pokeapi.co/api/v2";


// ==========================================
// FUNÇÃO PARA CARREGAR OS POKÉMON POR TIPO
// ==========================================

async function carregarCardsPorTipo(tipo, idContainer) {

    const container = document.getElementById(idContainer);

    // Verifica se o container existe
    if (!container) {
        console.error(`Elemento ${idContainer} não encontrado.`);
        return;
    }

    // Mensagem de carregamento
    container.setAttribute("aria-busy", "true");

    container.innerHTML = `
        <p class="loading-message">
            🔥 Invocando cartas elementais...
        </p>
    `;

    try {

        // Busca os Pokémon do tipo escolhido
        const respostaTipo = await fetch(
            `${API_BASE}/type/${encodeURIComponent(tipo)}`
        );

        if (!respostaTipo.ok) {
            throw new Error("Erro ao buscar o tipo Pokémon.");
        }

        const dadosTipo = await respostaTipo.json();

        // Seleciona os seis primeiros Pokémon
        const seisPrimeiros = dadosTipo.pokemon.slice(0, 6);

        if (seisPrimeiros.length === 0) {

            container.innerHTML = `
                <p class="empty-message">
                    Nenhum Pokémon encontrado.
                </p>
            `;

            return;
        }

        // Busca os detalhes de cada Pokémon simultaneamente
        const promessas = seisPrimeiros.map(async (item) => {

            const respostaPokemon = await fetch(
                item.pokemon.url
            );

            if (!respostaPokemon.ok) {
                throw new Error("Erro ao buscar os dados do Pokémon.");
            }

            return await respostaPokemon.json();

        });

        // Aguarda todas as requisições
        const pokemons = await Promise.all(promessas);

        // Limpa o container
        container.innerHTML = "";

        // Cria os cards
        pokemons.forEach((pokemon) => {

            container.innerHTML += criarCartaPokemon(pokemon);

        });

    } catch (erro) {

        console.error("Erro ao carregar Pokémon:", erro);

        container.innerHTML = `
            <p class="error-message" role="alert">
                Não foi possível carregar as cartas.
                Verifique sua conexão e tente novamente.
            </p>
        `;

    } finally {

        container.setAttribute("aria-busy", "false");

    }

}

// ==========================================
// FUNÇÃO PARA CRIAR CADA CARTA
// ==========================================

function criarCartaPokemon(pokemon) {

    // Imagem oficial do Pokémon
    const imagem =
        pokemon.sprites?.other?.["official-artwork"]?.front_default ||
        pokemon.sprites?.front_default ||
        "";

    // Conversão de medidas
    const altura = (pokemon.height / 10).toFixed(1);

    const peso = (pokemon.weight / 10).toFixed(1);

    // Busca os pontos de vida (HP)
    const hp = pokemon.stats.find(
        status => status.stat.name === "hp"
    )?.base_stat ?? "--";

    // Número e nome
    const numero = String(pokemon.id).padStart(3, "0");

    const nome = pokemon.name.toUpperCase();

    // Cria as etiquetas dos tipos
    const badges = pokemon.types.map(({ type }) => {

        return `
            <span class="type-badge ${escaparHTML(type.name)}">
                ${escaparHTML(type.name)}
            </span>
        `;

    }).join("");

    // Verifica se existe imagem
    const imagemHTML = imagem
        ? `
            <img
                src="${escaparHTML(imagem)}"
                alt="Ilustração oficial de ${escaparHTML(nome)}"
                loading="lazy"
            >
        `
        : `
            <span>Imagem indisponível</span>
        `;

    // Retorna o HTML da carta
    return `

        <article class="tcg-card">

            <header class="card-header">

                <h2 class="card-name">
                    #${numero} ${escaparHTML(nome)}
                </h2>

                <span class="card-hp">
                    HP ${hp}
                </span>

            </header>


            <div class="card-image">

                ${imagemHTML}

            </div>


            <div class="card-types">

                ${badges}

            </div>


            <p class="card-info">

                <strong>Alt:</strong> ${altura} m |

                <strong>Peso:</strong> ${peso} kg

            </p>

        </article>

    `;

}


// ==========================================
// FUNÇÃO PARA EVITAR INSERÇÃO DE HTML INDEVIDO
// ==========================================

function escaparHTML(valor) {

    return String(valor).replace(/[&<>"']/g, caractere => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    })[caractere]);

}


// ==========================================
// INICIALIZAÇÃO DA PÁGINA FOGO
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    carregarCardsPorTipo("fire", "cards-container");

}); 
