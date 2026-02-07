import { Stats } from "node:fs";
import { State } from "./state";

export async function commandInspect(state: State, pokemon_name: string) {
    const pokedex = state.pokedex;
    const pokemon = pokedex[pokemon_name]

    if (pokemon) {
        console.log(`Name: ${pokemon.name}`);
        console.log(`Height: ${pokemon.height}`);
        console.log(`Weight: ${pokemon.weight}`);
        console.log("Stats:");

        for (const stat of pokemon.stats) {
            console.log(` -${stat.stat.name}: ${stat.base_stat}`)
        }

        console.log("Types:");

        for (const type of pokemon.types) {
            console.log(` - ${type.type.name}`)
        }
    } else {
        console.log("You have not caught that pokemon");
    }
}