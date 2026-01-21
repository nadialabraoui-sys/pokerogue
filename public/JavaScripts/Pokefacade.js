export class Pokefacade{

    static cleanAllActive() {
        const menuTags = document.getElementsByTagName("a");
        for (let i = 0; i < menuTags.length; i++) {
            menuTags[i].className = "";
        }
    }

    static generateBattleScreen(container, pokemon) {
        this.cleanAllActive()
        container.innerHTML = ``;
        const trainerHP = 1000;
        const menuTag = document.getElementsByTagName("a")[0];
        menuTag.className = "active";
        const pokemonDisplay = `<div id="idPokemonDisplay"><span id="idAttack">Ataque: ${pokemon.attack}</span>
                                   <figure id="idSprite"><img alt="Actual Pokemon" src="${pokemon.sprite}"/></figure>
                                   <span id="idHp">HP: ${pokemon.hp}</span>
                                   </div>
                                <footer><div id="idBattleButtons">
                                <button class="battleButton">Escapar</button>
                                <button class="battleButton">Atacar</button>
                                <button class="battleButton">Capturar</button>
                                </div>
                                <div>
                                <span id="idTrainer">${trainerHP}</span>
                                </div>
                                <span id="message"></span>
                                </footer>`;
        container.insertAdjacentHTML("beforeend", pokemonDisplay);

        const escapeButton = document.getElementsByClassName("battleButton")[0];
        const attackButton = document.getElementsByClassName("battleButton")[1];
        const captureButton = document.getElementsByClassName("battleButton")[2];
        const message = document.getElementById('message');

        escapeButton.addEventListener("click", () => {ç
            localStorage.removeItem("currentPokemon");
            window.location.reload();

        });


        attackButton.addEventListener("click", () => {
            const pokeAttack = document.getElementById("idAttack").textContent;
            const getPokeHp = document.getElementById("idHp");
            const getTrainerHP = document.getElementById("idTrainer");

            let pokeHp = getPokeHp.textContent.split(":")[1].trim();

                let randomDamage = Math.floor(Math.random() * 40);
                    if ((pokeHp - randomDamage) > 0) {
                        getPokeHp.textContent = "HP: " + (pokeHp - randomDamage).toString();
                        let trainerHPAfterAttack = parseInt(getTrainerHP.textContent) - parseInt(pokeAttack.split(":")[1].trim());

                                if(trainerHPAfterAttack <= 0) {
                                    message.textContent = "Has perdido😿"
                                    getTrainerHP.textContent = "0";
                                    localStorage.setItem("combates", JSON.stringify());
                                }else{
                                    getTrainerHP.textContent = trainerHPAfterAttack.toString();
                                }
                    }else{
                        getPokeHp.textContent = "HP: 0";
                        localStorage.removeItem("currentPokemon");
                        message.textContent = "Has ganado!!😼"
                    }
        });

        captureButton.addEventListener("click", () => {
            const chances = 100 - (parseInt(document.getElementById("idHp").textContent) / pokemon.hp * 100);
            const gambling = Math.floor(Math.random() * 100);

            if(gambling <= chances) {
                //capturar pokemon
            }
        })
    }

    static generateTeamScreen(container) {
        this.cleanAllActive()
        container.innerHTML = ``;
        const menuTag = document.getElementsByTagName("a")[1];
        menuTag.className = "active";
    }

}