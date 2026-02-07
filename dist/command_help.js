export async function commandHelp(state) {
    console.log("Welcome to the Pokedex!");
    console.log("Usage: ");
    console.log();
    Object.values(state.commands).forEach(cmd => {
        console.log(`${cmd.name}: ${cmd.description}`);
    });
}
