function getPokemonEntry(i) {
  return {
    id: "",
    name: pokeInfo[i].name,
    image: pokeInfo[i]["sprites"]["other"]["official-artwork"]["front_default"],
    types: [],
    main: {
      height: pokeInfo[i].height * 10,
      weight: pokeInfo[i].weight / 10,
      "base experience": pokeInfo[i]["base_experience"],
      abilities: [],
    },
    stats: {
      hp: pokeInfo[i]["stats"][0]["base_stat"],
      attack: pokeInfo[i]["stats"][1]["base_stat"],
      defense: pokeInfo[i]["stats"][2]["base_stat"],
      "special-attack": pokeInfo[i]["stats"][3]["base_stat"],
      "special-defense": pokeInfo[i]["stats"][4]["base_stat"],
      speed: pokeInfo[i]["stats"][5]["base_stat"],
    },
    "evo-chain": [],
  };
}

function getCardboard(i, pokemon, mainType) {
  return `
        <div class="card-small border-${mainType}" onclick="showCard(${i})">
            <div class="card-small-top bg-${mainType}">
                <div class="card-id">${pokemon.id}</div>
                <div class="card-name">${pokemon.name}</div>
            </div>
            <div class="card-small-body">
                <img src="${pokemon.image}" class="card-small-img">
            </div>
        </div>
    `;
}

function createPokemonCard(i, pokemon, mainType) {
  return `
    <div class="pokemon-card bg-${mainType}">
        <div class="card-small border-${mainType}" onclick="showCard(${i})">
            <div class="card-small-top bg-${mainType}">
                <div class="card-id">${pokemon.id}</div>
                <div class="card-name">${pokemon.name}</div>
            </div>
            <div class="card-small-body">
                <img src="${pokemon.image}" class="card-small-img" loading="lazy">
            </div>
        </div>
    </div>`;
}

function getDialog(i, pokemon, mainType) {
  return `
        <img class="dialog-nav nav-left" src="./assets/img/arrow-left.png" onclick="showPreviousCard(); bubblingPrevention(event)">
        <div class="card-big border-${mainType}" onclick="bubblingPrevention(event)">
            <div class="card-big-top bg-${mainType}">
                <div class="card-id">${pokemon.id}</div>
                <div class="card-name">${pokemon.name}</div>
            </div>
            <div class="card-big-img-section">
                <div id="typeArea" class="card-big-type-area"></div>
                <img src=${pokemon.image} class="card-big-img">
            </div>
            <div class="card-big-info-section bg-${mainType}">
                <div class="card-big-info-tabs">
                    <div id="mainTab" class="card-big-tab bg-${mainType}" onclick="renderInfo('mainTab')">About</div>
                    <div id="statsTab" class="card-big-tab" onclick="renderInfo('statsTab')">Base Stats</div>
                    <div id="evoChainTab" class="card-big-tab" onclick="renderInfo('evoChainTab')">Evolution</div>
                </div>
                <div id="info" class="card-big-info"></div>
            </div>
        </div>
        <img class="dialog-nav nav-right" src="./assets/img/arrow-right.png" onclick="showNextCard(); bubblingPrevention(event)">
        <div id="dialog-nav-responsive">
            <img class="dialog-nav-responsive nav-left" src="./assets/img/arrow-left.png" onclick="showPreviousCard(); bubblingPrevention(event)">
            <img class="dialog-nav-responsive nav-right" src="./assets/img/arrow-right.png" onclick="showNextCard(); bubblingPrevention(event)">
        </div>
    `;
}

function getMain(pokemon) {
  return `
        <table id="tableInfo">
            <tbody>
                <tr>
                    <td>height</td>
                    <td>${pokemon.main.height} cm</td>
                </tr>
                <tr>
                    <td>weight</td>
                    <td>${pokemon.main.weight} kg</td>
                </tr>
                <tr>
                    <td>base experience</td>
                    <td>${pokemon.main["base experience"]}</td>
                </tr>
                <tr>
                    <td>abilities</td>
                    <td id="abilities"></td>
                </tr>
            </tbody>
        </table>
    `;
}

function getStats(pokemon) {
  return `
        <table id="tableInfo">
            <tbody>
                <tr>
                    <td>hp</td>
                    <td>
                        <div class="progress">
                            <div class="progress-bar bg-success" style="width: ${pokemon.stats.hp}%"></div>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>attack</td>
                    <td>
                        <div class="progress">
                            <div class="progress-bar bg-success" style="width: ${pokemon.stats.attack}%"></div>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>defense</td>
                    <td>
                        <div class="progress">
                            <div class="progress-bar bg-success" style="width: ${pokemon.stats.defense}%"></div>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>special-attack</td>
                    <td>
                        <div class="progress">
                            <div class="progress-bar bg-success" style="width: ${pokemon.stats["special-attack"]}%"></div>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>special-defense</td>
                    <td>
                        <div class="progress">
                            <div class="progress-bar bg-success" style="width: ${pokemon.stats["special-defense"]}%"></div>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td>speed</td>
                    <td>
                        <div class="progress">
                            <div class="progress-bar bg-success" style="width: ${pokemon.stats.speed}%"></div>
                        </div>
                    </td>
                </tr>
            </tbody>
        </table>
    `;
}
