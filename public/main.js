const URI = "https://pokeapi.co/api/v2/";

import {Pokemon} from "../models/Pokemon.js";
import {Pokefacade} from "./JavaScripts/patterns/Pokefacade.js";

function randomPokemon(max) {
    return Math.floor(Math.random() * max);
}

async function getPokemonData(pokemonNumber) {
    const response = await fetch(URI + "pokemon/" + pokemonNumber);
    if(response.status === 200) {
        const data = await response.json();
        const hp = data.stats.find(s => s.stat.name === "hp").base_stat;
        const attack = data.stats.find(s => s.stat.name === "attack").base_stat;
        return new Pokemon(pokemonNumber, hp, data.sprites.front_default, attack);
    }
}
function randomDamage() {
    return Math.floor(Math.random() * 40);
}



const container = document.getElementById("idSection")
document.addEventListener("DOMContentLoaded", () =>{
    const randomId = randomPokemon(100);
    getPokemonData(randomId).then((pokemonData) => {
        Pokefacade.generateBattleScreen(container, pokemonData);
    })

});
const menuBattle = document.getElementsByTagName("a")[0];
menuBattle.addEventListener("click", () =>{
    const randomId = randomPokemon(100);
    getPokemonData(randomId).then((pokemonData) => {
        Pokefacade.generateBattleScreen(container, pokemonData);
    })

});

const menuTeam = document.getElementsByTagName("a")[1];

menuTeam.addEventListener("click", () => {
    Pokefacade.generateTeamScreen(container);
    }
);