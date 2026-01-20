
const URI = "https://pokeapi.co/api/v2/";
let trainerHP = 1000;

function randomPokemon(max) {
    return Math.floor(Math.random() * max);
}

async function getSprite(pokemonNumber){
    let response = await fetch(URI + "pokemon?limit=100" + pokemonNumber);
    if(response.status === 200) {
        return response.json().sprites.front_default;
    }else{
        throw new Error("Something went wrong on sprite retrieving!!!")
    }
}

async function getHPStat(pokemonNumber) {
    let response = await fetch(URI + "pokemon?limit=100" + pokemonNumber);
    if(response.status === 200) {
        return parseInt(response.json().stats.HP);
    }else{
        throw new Error("Something went wrong on HP stat retrieving!!!")
    }
}

async function getAttackStat(pokemonNumber) {
    let response = await fetch(URI + "pokemon?limit=100" + pokemonNumber);
    if(response.status === 200) {
        return parseInt(response.json().stats.attack);
    }else{
        throw new Error("Something went wrong on attack stat retrieving!!!")
    }
}

function randomDamage() {
    return Math.floor(Math.random() * 40);
}

function battleScreen(main) {
   const menuTag = document.getElementsByTagName("a")[0];
}
