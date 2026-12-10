
const imagens = document.querySelectorAll(".carta-arte img");

imagens.forEach(async (imagem) => {

    const nomePokemon = imagem.alt.toLowerCase();

    try {
        const resposta = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${nomePokemon}`
        );

        if (!resposta.ok) {
            throw new Error("Pokémon não encontrado na API");
        }

        const dados = await resposta.json();

        imagem.src = dados.sprites.other["official-artwork"].front_default;

        console.log(`${nomePokemon} carregado com sucesso!`);

    } catch (erro) {
        console.log(`Erro ao carregar ${nomePokemon}:`, erro);
    }

});
