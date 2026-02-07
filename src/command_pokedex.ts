import { State } from "./state";

export async function commandPokedex(state: State) {
    Object.values(state.pokedex).forEach(pokemon => {
        console.log(` - ${pokemon.name}`)
    })
}