import { CLICommand } from "./state.js"
import { commandExit } from "./command_exit.js"
import { commandHelp } from "./command_help.js"
import { State } from "./state";
import { catchCommand } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { inspect } from "node:util";
import { commandPokedex } from "./command_pokedex.js";

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp
        },
        map: {
            name: "map",
            description: "Displays the names of 20 location areas",
            async callback(state: State) {
                const url = state.nextLocationsURL ?? undefined;

                const locations = await state.pokeApi.fetchLocations(url);

                for (const loc of locations.results) {
                    console.log(loc.name);
                }

                state.nextLocationsURL = locations.next;
                state.prevLocationsURL = locations.previous;
            }
        },
        mapb: {
            name: "mapb",
            description: "Displays the names of the previous 20 location areas",
            async callback(state: State) {
                const url = state.prevLocationsURL ?? undefined;

                if (!url) {
                    console.log("you're on the first page")
                    return
                }

                const locations = await state.pokeApi.fetchLocations(url);

                for (const loc of locations.results) {
                    console.log(loc.name);
                }

                state.nextLocationsURL = locations.next;
                state.prevLocationsURL = locations.previous;
            }
        },
        explore: {
            name: "explore",
            description: "Explore a location",
            async callback(state: State, area_name) {
                console.log(`Exploring ${area_name}...`)
                const location = await state.pokeApi.fetchLocation(area_name)
                console.log("Found Pokemon:")

                for (const encounter of location.pokemon_encounters) {
                    console.log(` - ${encounter.pokemon.name}`)
                }
            }
        },
        catch: {
            name: "catch",
            description: "Attempt to catch a pokemon",
            callback: catchCommand
        },
        inspect: {
            name: "inspect",
            description: "Inspect one of your pokemon",
            callback: commandInspect
        },
        pokedex: {
            name: "pokedex",
            description: "View the pokemons registered in your pokedex",
            callback: commandPokedex
        }
    }
}