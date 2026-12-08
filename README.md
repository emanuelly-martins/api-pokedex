# API POKEDEX
Portal web multipáginas desenvolvido como Projeto Integrador Final do Curso Técnico em Desenvolvimento de Sistemas. A aplicação consome dados em tempo real da 

**PokéAPI** (RESTful) para exibir cartas colecionáveis interativas (estilo TCG de livraria) divididas por categorias elementais.

## REQUISITOS FUNCIONAIS (RF)
* **[RF01]** A página de cada tipo elemental deve consultar o endpoint de tipos da PokéAPI (`https://pokeapi.co/api/v2/type/{elemento}`) e renderizar dinamicamente pelo menos 6 cartas de personagens pertencentes àquela categoria.

* **[RF02]** O sistema deve exibir uma barra de navegação superior comum (nav) em todas as 6 páginas, permitindo trânsito fluido entre a Home (index.html), as 4 páginas elementais (fogo.html, agua.html, terra.html, planta.html) e a página da equipe (equipe.html).

* **[RF03]** Cada carta colecionável (card TCG) deve exibir obrigatoriamente: número de identificação (#ID), nome do Pokémon, ilustração oficial de alta fidelidade (sprites.other['official-artwork'].front_default), badges dos tipos elementais, altura, peso e atributos/pontos de vida (HP).

* **[RF04]** O sistema deve apresentar feedback visual dinâmico de carregamento (estado de loading, ex: "Invocando cartas elementais...") enquanto aguarda a resolução das requisições assíncronas à PokéAPI.

* **[RF05]** O sistema deve exibir uma mensagem amigável de erro de rede na interface caso ocorra falha de conexão, timeout ou indisponibilidade da PokéAPI.

* **[RF06]** A página inicial (index.html) deve apresentar o propósito do portal, a contextualização técnica sobre o consumo da PokéAPI, as tecnologias utilizadas (HTML5, CSS3, JS ES6) e atalhos visuais para as categorias elementais.

* **[RF07]** A página da equipe (equipe.html) deve listar todos os 5 a 6 integrantes do grupo contendo foto, nome completo, papel ágil desempenhado, atribuições técnicas e link direto para o perfil individual no GitHub.


## REQUISITOS NÃO FUNCIONAIS (RFN)
* **[RNF01]** A listagem de cartas colecionáveis deve ser responsiva, exibindo 3 colunas em telas Desktop, 2 colunas em Tablets e 1 coluna em Smartphones através de CSS Grid ou Flexbox.

* **[RNF02]** O projeto deve utilizar HTML5 semântico (header, nav, main, section, article, footer) e manter rigorosa separação de responsabilidades entre estrutura (.html), estilização (css/global.css, css/cards.css, css/temas.css) e lógica (js/api.js).

* **[RNF03]** O consumo dos detalhes dos 6 Pokémon de cada categoria deve ser executado de forma paralela e assíncrona utilizando async/await combinado com Promise.all(), otimizando o tempo de resposta da página.

* **[RNF04]** Cada página elemental deve aplicar uma identidade visual temática própria (paleta de cores e bordas temáticas definidas em temas.css) correspondente ao respectivo elemento (Fogo, Água, Terra e Planta).

* **[RNF05]** Todos os recursos locais (imagens de logo, fotos dos integrantes e folhas de estilo) devem utilizar caminhos relativos padronizados, garantindo funcionamento pleno sem dependência de cache local ou caminhos absolutos.


## REGRAS DE NEGÓCIO (RN)
* **[RN01]** Como a PokéAPI devolve a altura em decímetros e o peso em hectogramas, o sistema deve obrigatoriamente converter esses dados dividindo-os por 10, exibindo os valores formatados com uma casa decimal em metros (m) e quilogramas (kg).

* **[RN02]** Os nomes dos Pokémon renderizados no cabeçalho das cartas colecionáveis devem ser padronizados e exibidos integralmente em letras maiúsculas (toUpperCase()), precedidos pelo símbolo # e seu respectivo ID.

* **[RN03]** Caso um Pokémon possua mais de um tipo elemental cadastrado na API, todas as suas tipagens devem ser exibidas em formato de badges estilizadas dentro da faixa de tipos da carta.

* **[RN04]** Para garantir a integridade do código na branch principal (main), é terminantemente proibido realizar commits diretos na main; toda alteração deve ocorrer em branches de funcionalidade (feature/*) e passar por Pull Request revisado por outro integrante da equipe.

---

## CRONOGRAMA INTERNO DA EQUIPE COM CARGA HORÁRIA E RESPONSÁVEIS.
| Papel Ágil | Responsável | Carga Horária | Principais Entregas e Responsabilidades |
| :--- | :--- | :---: | :--- |
| **Scrum Master / Líder Técnico** | Emanuelly | 20h | Criação do repositório GitHub, gestão de colaboradores, manutenção do quadro Kanban, facilitação de dailies e controle de merges/PRs na main. |
| **Product Owner / Documentador** | Letícia | 20h | Elicitação de requisitos (RF/RNF/RN), redação do README.md, descrição textual da Home, elaboração do Wireframe e validação de aceite. |
| **Dev Frontend: Marcação e Estilos 1** | Paloma | 20h | Estruturação semântica HTML5 (index.html, equipe.html, fogo.html, agua.html), navbar compartilhada e global.css. |
| **Dev Frontend: Marcação e Estilos 2** | Gabriela | 20h | Estruturação HTML5 (terra.html, planta.html), design dos cards TCG (cards.css), paletas elementais (temas.css) e responsividade Grid. |
| **Dev Frontend: Integração e Lógica** | Pamela | 20h | Desenvolvimento do módulo js/api.js com fetch, async/await e Promise.all(), conversões matemáticas (RN01/RN02) e estados de loading/erro. |
| **QA Tester & Code Reviewer** | Maria Eduarda B. | 20h | Revisão técnica de Pull Requests, testes de responsividade (Desktop/Tablet/Mobile), simulação de falhas de rede (offline/404) e checklist final.

---

## DESENVOLVEDORAS :
| Aluno(a)s | Perfil [GitHub] |
| --- | --- |
| Emanuelly Martins | https://github.com/emanuelly-martins |
| Letícia Santos | https://github.com/Let64 |
| Gabriela Gimenes | https://github.com/gabygimenes |
| Pamela Carvalho | https://github.com/Pamcarvalho0 |
| Paloma Fernanda | https://github.com/palomafsil |
| Maria Eduarda | https://github.com/mariaecandido6-lgtm |
