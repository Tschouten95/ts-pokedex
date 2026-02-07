import { startREPL } from "./repl.js";
import { initState } from "./state.js";


function main() {
    const state = initState();
    return startREPL(state);
}

main();