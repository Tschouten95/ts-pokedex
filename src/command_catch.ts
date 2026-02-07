import type { State } from "./state.js"

function calculateCatchChange(baseExperience: number): number {
    const maxExp = 300
    const minChance = 0.2
    const maxChance = 1.0

    const t = Math.min(baseExperience, maxExp) / maxExp
    const chance = maxChance - t * (maxChance - minChance)

    return chance
}

export async function catchCommand(state: State, pokemon_name: string) {
    const pokemon = await state.pokeApi.fetchPokemon(pokemon_name)

    console.log(`Throwing a Pokeball at ${pokemon_name}...`)
    const catchChange = calculateCatchChange(pokemon.base_experience)
    const roll = Math.random()

    if (roll < catchChange) {
        console.log(`${pokemon_name} was caught!`);
        state.pokedex[pokemon_name] = pokemon;
        console.log(`You may now inspect it with the inspect command.`)
    } else {
        console.log(`${pokemon_name} escaped!`)
    }
}