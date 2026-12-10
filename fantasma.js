
const pokemons = [
    "gastly",
    "haunter",
    "gengar",
    "misdreavus",
    "duskull",
    "drifloon"
];

async function carregarPokemons() {

    const cartas = document.querySelector("#cartas");

    for (const nome of pokemons) {

        const resposta = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${nome}`
        );

        const dados = await resposta.json();

        const imagem = dados.sprites.other["official-artwork"].front_default;

        const numero = String(dados.id).padStart(3, "0");

        const hp = dados.stats.find(
            atributo => atributo.stat.name === "hp"
        ).base_stat;

        const tipos = dados.types.map(
            tipo => tipo.type.name
        ).join(" / ");

        const altura = (dados.height / 10).toFixed(1);
        const peso = (dados.weight / 10).toFixed(1);

        const card = document.createElement("article");

        card.classList.add("card");

        card.innerHTML = `
            <header class="card-topo">
                <h3>#${numero} ${dados.name.toUpperCase()}</h3>
                <strong>HP ${hp}</strong>
            </header>

            <figure class="imagem">
                <img src="${imagem}" alt="${dados.name}">
            </figure>

            <section class="tipos">
                ${dados.types.map(tipo =>
                    `<span>${tipo.type.name.toUpperCase()}</span>`
                ).join("")}
            </section>

            <p class="medidas">
                Alt: ${altura} m | Peso: ${peso} kg
            </p>

            <footer class="status">
                <p>HP: ${hp}</p>
                <section class="barra">
                    <span style="width: ${Math.min(hp, 100)}%"></span>
                </section>
            </footer>
        `;

        cartas.appendChild(card);
    }
}

carregarPokemons();
