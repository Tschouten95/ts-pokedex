export async function commandPokedex(state) {
    Object.values(state.pokedex).forEach(pokemon => {
        console.log(` - ${pokemon.name}`);
    });
}
